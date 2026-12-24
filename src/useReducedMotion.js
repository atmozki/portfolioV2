import { useSyncExternalStore } from 'react'

// Also react to preference changes while a page is open.
const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
const snapshot = () => preference.matches

function subscribe(notify) {
  preference.addEventListener('change', notify)
  return () => preference.removeEventListener('change', notify)
}

export default function useReducedMotion() {
  return useSyncExternalStore(subscribe, snapshot)
}
