import { useRef } from 'react'
import { useSmoothScroll } from '@/hooks/use-smooth-scroll'

export default function ScrollProgress() {
  const progress = useRef<HTMLDivElement>(null)
  useSmoothScroll(progress)
  return (
    <div
      ref={progress}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-10 h-1 origin-left bg-teal-600"
      style={{ transform: 'scaleX(0)' }}
    />
  )
}
