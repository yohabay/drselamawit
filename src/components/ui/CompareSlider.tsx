import { useCallback, useRef, useState } from 'react'
import { cn } from '../../lib/utils'

type CompareSliderProps = {
  beforeSrc: string
  afterSrc: string
  beforeAlt?: string
  afterAlt?: string
  splitImage?: boolean
  className?: string
}

export function CompareSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Before',
  afterAlt = 'After',
  splitImage = false,
  className,
}: CompareSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [pct, setPct] = useState(50)
  const dragging = useRef(false)

  const move = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width)
    setPct((x / rect.width) * 100)
  }, [])

  const imgClass =
    'absolute inset-0 h-full w-full object-cover object-[center_45%]'

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative w-full cursor-ew-resize select-none touch-none overflow-hidden rounded-2xl bg-[#2a2428] shadow-2xl ring-1 ring-brand-200/50',
        'aspect-[4/3] min-h-[280px] max-h-[min(70vh,480px)] sm:aspect-[3/2] sm:max-h-[520px]',
        className,
      )}
      onPointerDown={(e) => {
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e.clientX)
      }}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => {
        dragging.current = false
      }}
      onPointerCancel={() => {
        dragging.current = false
      }}
    >
      {splitImage ? (
        <SplitCompare src={beforeSrc} pct={pct} beforeAlt={beforeAlt} afterAlt={afterAlt} />
      ) : (
        <>
          <img src={afterSrc} alt={afterAlt} className={imgClass} draggable={false} />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
          >
            <img
              src={beforeSrc}
              alt={beforeAlt}
              className={imgClass}
              draggable={false}
            />
          </div>
        </>
      )}

      <span className="pointer-events-none absolute left-4 top-4 z-20 rounded-md bg-black/70 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
        Before
      </span>
      <span className="pointer-events-none absolute right-4 top-4 z-20 rounded-md bg-brand-600 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
        After
      </span>

      <p className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-sm">
        Drag to compare
      </p>

      <div
        className="absolute top-0 bottom-0 z-10 w-1 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]"
        style={{ left: `${pct}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-brand-500 bg-white text-brand-700 shadow-xl">
          <span className="text-lg font-bold" aria-hidden>
            ↔
          </span>
        </div>
      </div>
    </div>
  )
}

function SplitCompare({
  src,
  pct,
  beforeAlt,
  afterAlt,
}: {
  src: string
  pct: number
  beforeAlt: string
  afterAlt: string
}) {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${src})`,
          backgroundSize: '200% auto',
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat',
        }}
        role="img"
        aria-label={afterAlt}
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: '200% auto',
            backgroundPosition: 'left center',
            backgroundRepeat: 'no-repeat',
          }}
          role="img"
          aria-label={beforeAlt}
        />
      </div>
    </>
  )
}
