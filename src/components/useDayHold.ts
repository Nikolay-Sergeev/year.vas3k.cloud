import { useEffect, useRef } from "react"

// A synthetic click can otherwise hit the newly opened dialog or the note button.
function suppressReleaseClick() {
  const controller = new AbortController()
  const options = { capture: true, signal: controller.signal }
  const clear = () => controller.abort()
  window.addEventListener("pointerdown", clear, options)
  window.addEventListener("click", e => {
    if (e.detail !== 0) {
      e.preventDefault()
      e.stopPropagation()
    }
    clear()
  }, options)
  window.setTimeout(clear, 500)
}

// Keep native panning enabled. A hold only previews the target until release.
export function useDayHold(scope: string) {
  const active = useRef<AbortController | null>(null)
  useEffect(() => () => active.current?.abort(), [scope])

  return (event: React.PointerEvent<HTMLElement>, commit: () => void) => {
    if (event.pointerType !== "touch" || !event.isPrimary) return
    const { pointerId, clientX, clientY, currentTarget: day } = event
    active.current?.abort()
    const controller = new AbortController()
    active.current = controller
    const options = { capture: true, signal: controller.signal }
    const cancel = () => controller.abort()
    const moved = (e: PointerEvent) => Math.hypot(e.clientX - clientX, e.clientY - clientY) > 10
    let held = false
    const timer = window.setTimeout(() => {
      held = true
      day.classList.add("day-held")
    }, 550)
    controller.signal.addEventListener("abort", () => {
      window.clearTimeout(timer)
      day.classList.remove("day-held")
      active.current = null
    })
    window.addEventListener("pointermove", e => {
      if (e.pointerId === pointerId && moved(e)) cancel()
    }, options)
    window.addEventListener("pointerup", e => {
      cancel()
      if (held && e.pointerId === pointerId && !moved(e) && day.isConnected) {
        suppressReleaseClick()
        commit()
      }
    }, options)
    window.addEventListener("pointerdown", cancel, options)
    window.addEventListener("pointercancel", cancel, options)
    window.addEventListener("scroll", cancel, options)
    window.addEventListener("blur", cancel, options)
    window.addEventListener("contextmenu", e => e.preventDefault(), options)
  }
}
