import { useEffect, useState } from 'react'

// True while at least `amount` (0 to 1) of the element is on screen.
export default function useInView(ref, amount = 0.4) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: amount })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, amount])

  return inView
}
