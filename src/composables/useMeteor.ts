import { onScopeDispose } from 'vue'
import { gsap } from 'gsap'
import { reduced } from '../content'

// A tap on the landscape sends a transient streak of light through that point.
// No animation loop is needed while the scene is idle.
export function useMeteor() {
  const flights = new Map<HTMLElement, gsap.core.Timeline>()
  function shoot(event: MouseEvent) {
    if (reduced.matches || flights.size >= 4 || !(event.target instanceof Element)) return
    if (event.target.closest('button,a,.focus-timer') || window.getSelection()?.toString()) return
    const root = event.currentTarget as HTMLElement
    const rect = root.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const trail = document.createElement('i')
    trail.className = 'meteor'
    trail.setAttribute('aria-hidden', 'true')
    root.appendChild(trail)
    const reach = Math.min(380, Math.max(185, rect.width * 0.22))
    const fly = gsap.timeline({
      onComplete() {
        trail.remove()
        flights.delete(trail)
      },
    })
    flights.set(trail, fly)
    fly
      .set(trail, {
        left: x,
        top: y,
        width: reach * 0.7,
        rotation: -29,
        transformOrigin: 'left center',
        opacity: 0,
      })
      .fromTo(
        trail,
        { x: reach * 0.65, y: -reach * 0.36 },
        { x: -reach * 0.75, y: reach * 0.416, ease: 'power1.out', duration: 1.15 },
      )
      .to(trail, { opacity: 0.98, duration: 0.18 }, 0)
      .to(trail, { opacity: 0, scaleX: 0.1, ease: 'power2.out', duration: 0.77 }, 0.38)
  }
  onScopeDispose(() => {
    for (const [trail, flight] of flights) {
      flight.kill()
      trail.remove()
    }
  })
  return shoot
}
