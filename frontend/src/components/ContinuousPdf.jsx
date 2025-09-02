import React, { useEffect, useMemo, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`

export default function ContinuousPdf({ src, className }) {
  const [numPages, setNumPages] = useState(null)
  const [error, setError] = useState('')
  const [width, setWidth] = useState(0)
  const containerRef = React.useRef(null)

  useEffect(() => {
    const onResize = () => setWidth(containerRef.current?.clientWidth || 0)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const onDocLoad = ({ numPages }) => setNumPages(numPages)

  const options = useMemo(() => ({
    httpHeaders: { Accept: 'application/pdf' },
    withCredentials: false,
  }), [])

  return (
    <div ref={containerRef} className={className}>
      {error && <div className="p-4 text-red-400">{error}</div>}
      <Document file={{ url: src }} onLoadSuccess={onDocLoad} onLoadError={(e) => setError(String(e))} options={options} loading={<div className="p-4">Loading…</div>}>
        {Array.from(new Array(numPages || 0), (_ , index) => (
          <Page
            key={`page_${index + 1}`}
            pageNumber={index + 1}
            width={width}
            renderTextLayer={false}
            renderAnnotationLayer={false}
            className="!mb-0"
          />
        ))}
      </Document>
    </div>
  )
}
