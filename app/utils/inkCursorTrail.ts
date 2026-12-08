type TrailPoint = { x: number; y: number; distance: number }

const maxTrailLength = 72
const trailDecayMs = 75

export function createInkCursorTrail(elements: NodeListOf<HTMLElement>) {
  const particles = Array.from(elements, (element, index) => ({
    element,
    offset: index / Math.max(1, elements.length - 1),
    scale: 1 - index / elements.length
  }))
  const points: TrailPoint[] = []
  let length = 0
  let lastMoveTime = 0

  function lengthAt(time: number) {
    return length * Math.exp(-Math.max(0, time - lastMoveTime) / trailDecayMs)
  }

  function record({ clientX: x, clientY: y, timeStamp }: PointerEvent) {
    const previous = points.at(-1)
    const step = previous ? Math.hypot(x - previous.x, y - previous.y) : 0
    if (previous && (step === 0 || timeStamp < lastMoveTime)) return

    const distance = (previous?.distance ?? 0) + step
    length = Math.min(maxTrailLength, lengthAt(timeStamp) + step)
    lastMoveTime = timeStamp
    points.push({ x, y, distance })

    // Keep the segment that crosses the tail so its endpoint can be interpolated.
    while (points.length > 1 && points[1]!.distance <= distance - length) points.shift()
  }

  function render(time: number, scale: number) {
    const head = points.at(-1)
    if (!head) return

    const visibleLength = lengthAt(time)
    let index = points.length - 1
    for (const particle of particles) {
      const distance = head.distance - visibleLength * particle.offset
      while (index > 0 && points[index - 1]!.distance >= distance) index--

      const end = points[index]!
      const start = points[Math.max(0, index - 1)]!
      const span = end.distance - start.distance
      const t = span ? (end.distance - distance) / span : 0
      const x = end.x - head.x + (start.x - end.x) * t
      const y = end.y - head.y + (start.y - end.y) * t
      particle.element.style.transform = `translate(${x}px, ${y}px) scale(${particle.scale * scale})`
    }
  }

  function clear() {
    points.length = 0
    length = 0
    lastMoveTime = 0
  }

  return {
    get head() {
      return points.at(-1)
    },
    record,
    render,
    clear
  }
}
