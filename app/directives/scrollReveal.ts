import type { ObjectDirective } from 'vue'
import '@/assets/css/scroll-reveal.css'

const revealFraction = 0.25
let observer: IntersectionObserver | undefined

function showImmediately(event: FocusEvent) {
  delete (event.currentTarget as HTMLElement).dataset.scrollReveal
}

function updateVisibility(entries: IntersectionObserverEntry[]) {
  for (const entry of entries) {
    const element = entry.target as HTMLElement
    if (!entry.isIntersecting) {
      element.dataset.scrollReveal = 'waiting'
      continue
    }

    if (element.dataset.scrollReveal !== 'waiting') continue
    const viewportHeight = entry.rootBounds?.height ?? window.innerHeight
    // A block taller than four screens cannot reach the usual intersection ratio.
    if (
      entry.intersectionRatio >= revealFraction ||
      entry.boundingClientRect.height * revealFraction >= viewportHeight
    ) {
      element.dataset.scrollReveal = 'enter'
    }
  }
}

export const vScrollReveal: ObjectDirective<HTMLElement> = {
  mounted(element) {
    if (!('IntersectionObserver' in window)) return

    observer ??= new IntersectionObserver(updateVisibility, { threshold: [0, revealFraction] })
    const bounds = element.getBoundingClientRect()
    if (bounds.top >= window.innerHeight || bounds.bottom <= 0)
      element.dataset.scrollReveal = 'waiting'
    observer.observe(element)
    element.addEventListener('focusin', showImmediately)
  },
  beforeUnmount(element) {
    observer?.unobserve(element)
    element.removeEventListener('focusin', showImmediately)
    delete element.dataset.scrollReveal
  }
}
