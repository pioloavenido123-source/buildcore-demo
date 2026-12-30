import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

/**
 * New pages start at the beginning; history traversal returns to the reader's
 * place. Keep positions per history entry (including native hash entries).
 * Nothing is animated, including when reduced motion is requested.
 */
export function RouteTransition() {
  const { key, pathname, search, hash } = useLocation()
  const navigationType = useNavigationType()
  const previous = useRef<{ entry: string; page: string } | null>(null)
  const positions = useRef(new Map<string, { x: number; y: number }>())

  useLayoutEffect(() => {
    const entry = JSON.stringify([key, pathname, search, hash])
    const page = pathname + search
    const last = previous.current
    const restoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    function scrollToAnchor() {
      if (!hash) return false
      let id = hash.slice(1)
      try {
        id = decodeURIComponent(id)
      } catch {
        // A malformed fragment must not break navigation.
      }
      const target = document.getElementById(id)
      if (!target) return false
      target.scrollIntoView({ behavior: 'instant' })
      return true
    }

    // Do not take focus or reset the viewport on initial load (or StrictMode's
    // repeated setup). Native same-page anchors, including the skip link, own
    // their usual scrolling and focus behavior.
    if (last && last.entry !== entry) {
      if (navigationType === 'POP') {
        const position = positions.current.get(entry)
        if (position) {
          window.scrollTo({ left: position.x, top: position.y, behavior: 'instant' })
        } else if (!scrollToAnchor()) {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
        }
      } else if (last.page !== page) {
        document.getElementById('main-content')?.focus({ preventScroll: true })
        if (!scrollToAnchor()) {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
        }
      }
    }

    previous.current = { entry, page }
    function rememberPosition() {
      positions.current.set(entry, { x: window.scrollX, y: window.scrollY })
    }
    rememberPosition()
    window.addEventListener('scroll', rememberPosition, { passive: true })
    return () => {
      window.removeEventListener('scroll', rememberPosition)
      window.history.scrollRestoration = restoration
    }
  }, [key, pathname, search, hash, navigationType])

  return null
}
