import React, { useEffect, useRef } from 'react'
import ContinuousPdf from './ContinuousPdf.jsx'

export default function ChapterContainer({ id, src, onHeight }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const ro = new ResizeObserver(() => {
      const h = el.getBoundingClientRect().height
      onHeight?.(id, h)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [id, onHeight])

  return (
    <div ref={ref} data-chapter={id} className="mb-0">
      <ContinuousPdf src={src} className="max-w-4xl mx-auto p-2 sm:p-4" onLoaded={() => {
        const h = ref.current?.getBoundingClientRect().height || 0
        onHeight?.(id, h)
      }} />
    </div>
  )
}
