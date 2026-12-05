import type { Ref } from 'vue'
import { getInkCursorCreases, getInkCursorPath, inkCursorHotspot } from '@/utils/inkCursorShape'

type InkParticle = {
  element: HTMLElement
  x: number
  y: number
  scale: number
  range: number
  angleX: number
  angleY: number
}

const particleSize = 26
const followingRatio = 0.35
const wobbleAngleStep = 0.05
const frameDuration = 1000 / 60
const pressedScale = 1.5
const pressResponse = 45
const minimumPressDuration = 160
const pointerEnterResponse = 90
const pointerLeaveResponse = 70
const trailRadius = 72
const idlePath = getInkCursorPath(0, 0, 0)
const textPath = getInkCursorPath(0, 1, 0)
const clickableSelector = [
  'a[href]',
  'button',
  'summary',
  '[role="button"]',
  '[role="link"]',
  'input[type="button"]',
  'input[type="submit"]',
  'input[type="reset"]',
  '[data-cursor="pointer"]'
].join(',')

const textSelector = [
  'h1, h2, h3, h4, h5, h6',
  'p, dt, dd, blockquote, figcaption, pre, code, time',
  'textarea',
  'input:not([type]), input:is([type="text"], [type="search"], [type="email"], [type="url"], [type="tel"], [type="password"], [type="number"])'
].join(',')

function approachWeight(current: number, active: boolean, blend: number) {
  const target = active ? 1 : 0
  const next = current + (target - current) * blend
  return Math.abs(next - target) < 0.001 ? target : next
}

export function useInkCursor(cursor: Readonly<Ref<HTMLElement | null>>) {
  const visible = shallowRef(false)
  let dispose: (() => void) | undefined

  onMounted(() => {
    if (!cursor.value) return
    const cursorElement = cursor.value

    const shape = cursor.value.querySelector<SVGSVGElement>('.ink-cursor__shape')
    const outline = cursor.value.querySelector<SVGPathElement>('.ink-cursor__outline')
    const creases = cursor.value.querySelector<SVGPathElement>('.ink-cursor__creases')
    if (!shape || !outline) return

    const children = cursor.value.querySelectorAll<HTMLElement>('.ink-cursor__particle')
    const particles: InkParticle[] = Array.from(children, (child, index) => {
      const scale = 1 - index / children.length
      return {
        element: child,
        x: 0,
        y: 0,
        scale,
        range: particleSize / 2 - (particleSize / 2) * scale + 2,
        angleX: Math.random() * Math.PI * 2,
        angleY: Math.random() * Math.PI * 2
      }
    })
    const stableHeadCount = Math.floor(particles.length * 0.3)
    const media = window.matchMedia(
      '(min-width: 481px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    )
    let frame: number | undefined
    let previousTime = 0
    let mouseX = 0
    let mouseY = 0
    let pressed = false
    let pressUntil = 0
    let cursorScale = 1
    let hoverScale = 1
    let targetShape: 'idle' | 'hand' | 'text' = 'idle'
    let pointerProgress = 0
    let textProgress = 0
    let lastPath = ''

    function hide() {
      if (frame !== undefined) cancelAnimationFrame(frame)
      frame = undefined
      previousTime = 0
      pressed = false
      pressUntil = 0
      cursorScale = 1
      hoverScale = 1
      targetShape = 'idle'
      pointerProgress = 0
      textProgress = 0
      lastPath = ''
      visible.value = false
    }

    function render(time: number) {
      const elapsed = previousTime ? Math.min(time - previousTime, 32) : frameDuration
      previousTime = time
      const frameRatio = elapsed / frameDuration
      const following = Math.pow(followingRatio, frameRatio)
      const response = targetShape === 'idle' ? pointerLeaveResponse : pointerEnterResponse
      const blend = 1 - Math.exp(-elapsed / response)
      pointerProgress = approachWeight(pointerProgress, targetShape === 'hand', blend)
      textProgress = approachWeight(textProgress, targetShape === 'text', blend)
      const pressScale =
        pressed || time < pressUntil ? 1 + (pressedScale - 1) * (1 - textProgress) : 1
      const targetScale = hoverScale * pressScale
      cursorScale += (targetScale - cursorScale) * (1 - Math.exp(-elapsed / pressResponse))
      let path = idlePath
      if (textProgress === 1) path = textPath
      else if (pointerProgress || textProgress)
        path = getInkCursorPath(pointerProgress, textProgress, time)
      if (path !== lastPath) {
        outline!.setAttribute('d', path)
        lastPath = path
      }
      if (pointerProgress > 0.75)
        creases?.setAttribute('d', getInkCursorCreases(pointerProgress, time))
      creases?.setAttribute('opacity', String(Math.max(0, (pointerProgress - 0.75) / 0.25)))
      cursorElement.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      shape!.style.transform = `translate(${particleSize / 2 - inkCursorHotspot.x}px, ${particleSize / 2 - inkCursorHotspot.y}px) scale(${cursorScale})`
      const trailWeight = Math.max(0, 1 - pointerProgress - textProgress)
      let x = mouseX
      let y = mouseY

      for (const [index, particle] of particles.entries()) {
        particle.x = x
        particle.y = y

        let offsetX = 0
        let offsetY = 0
        if (index > stableHeadCount) {
          particle.angleX += wobbleAngleStep * frameRatio
          particle.angleY += wobbleAngleStep * frameRatio
          offsetX = Math.sin(particle.angleX) * particle.range * cursorScale
          offsetY = Math.sin(particle.angleY) * particle.range * cursorScale
        }

        const localX = particle.x - mouseX + offsetX
        const localY = particle.y - mouseY + offsetY
        const distance = Math.hypot(localX, localY)
        const clamp = distance > trailRadius ? trailRadius / distance : 1
        particle.element.style.transform = `translate(${localX * clamp}px, ${localY * clamp}px) scale(${particle.scale * cursorScale * trailWeight})`

        const next = particles[index + 1]
        if (!next) continue
        x += (next.x - particle.x) * following
        y += (next.y - particle.y) * following
      }

      frame = requestAnimationFrame(render)
    }

    function updateTarget(target: EventTarget | null) {
      const element = target instanceof Element ? target : null
      const control = element?.closest(clickableSelector)
      hoverScale = control?.matches('[data-cursor-size="small"]') ? 0.5 : 1
      if (control) {
        targetShape = control.closest(':disabled, [aria-disabled="true"], [inert]')
          ? 'idle'
          : 'hand'
      } else if (
        element?.closest(textSelector) ||
        (element instanceof HTMLElement && element.isContentEditable) ||
        (element?.matches('span, li, td, th') &&
          Array.from(element.childNodes).some(
            (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
          ))
      ) {
        targetShape = 'text'
      } else {
        targetShape = 'idle'
      }

      if (!visible.value) {
        for (const particle of particles) {
          particle.x = mouseX
          particle.y = mouseY
        }
      }

      visible.value = true
      if (frame === undefined) frame = requestAnimationFrame(render)
    }

    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType !== 'mouse' || document.hidden) return
      mouseX = event.clientX - particleSize / 2
      mouseY = event.clientY - particleSize / 2
      pressed = (event.buttons & 1) !== 0
      updateTarget(event.target)
    }

    function updateScrollTarget() {
      if (!visible.value) return
      updateTarget(document.elementFromPoint(mouseX + particleSize / 2, mouseY + particleSize / 2))
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) hide()
    }

    function press(event: PointerEvent) {
      if (!media.matches || event.pointerType !== 'mouse' || event.button !== 0 || document.hidden)
        return
      move(event)
      pressed = true
      pressUntil = performance.now() + minimumPressDuration
    }

    function release(event: PointerEvent) {
      if (event.pointerType === 'mouse' && event.button === 0) pressed = false
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Tab') hide()
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', move, { passive: true })
    window.addEventListener('scroll', updateScrollTarget, { passive: true, capture: true })
    window.addEventListener('pointerdown', press, { passive: true, capture: true })
    window.addEventListener('pointerup', release, { passive: true, capture: true })
    window.addEventListener('pointercancel', hide)
    window.addEventListener('pointerout', leave)
    window.addEventListener('blur', hide)
    window.addEventListener('resize', hide)
    window.addEventListener('keydown', handleKey)
    document.addEventListener('visibilitychange', hide)
    media.addEventListener('change', hide)

    dispose = () => {
      hide()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', move)
      window.removeEventListener('scroll', updateScrollTarget, true)
      window.removeEventListener('pointerdown', press, true)
      window.removeEventListener('pointerup', release, true)
      window.removeEventListener('pointercancel', hide)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('blur', hide)
      window.removeEventListener('resize', hide)
      window.removeEventListener('keydown', handleKey)
      document.removeEventListener('visibilitychange', hide)
      media.removeEventListener('change', hide)
    }
  })

  onBeforeUnmount(() => dispose?.())

  return { visible }
}
