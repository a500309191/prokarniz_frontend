import './Drawing.scss'
import { useEffect, useRef } from 'react'
import { context } from '@src/context/context.ts'

export function Drawing() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return
    context.init(containerRef.current)
  }, [])

  return <div className={'drawing-container'} ref={containerRef}></div>
}
