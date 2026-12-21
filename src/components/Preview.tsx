import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import PoemPage from './PoemPage'
import { FORMAT_BY_ID } from '../lib/formats'
import type { PoemState } from '../lib/poem'

interface Props {
  actions?: ReactNode
  state: PoemState
  pageRef?: RefObject<HTMLDivElement | null>
  index: number
  onOpen?: () => void
  onRead?: () => void
}

export default function Preview({ state, pageRef, index, onOpen, onRead, actions }: Props) {
  const actionHeight = actions ? 44 : 0
  const boxRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.2)
  const format = FORMAT_BY_ID.get(state.formatId)!
  const previous = useRef({ state, index })
  const [turn, setTurn] = useState<{ page: PoemState; forward: boolean } | null>(null)

  useLayoutEffect(() => {
    const old = previous.current
    previous.current = { state, index }
    if (old.index !== index && old.state.formatId === state.formatId &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTurn({ page: old.state, forward: index > old.index })
    }
  }, [state, index])

  useLayoutEffect(() => {
    const box = boxRef.current!
    const fit = () => {
      const { width, height } = box.getBoundingClientRect()
      if (width && height) setScale(Math.min(width / format.w, Math.max(0, height - actionHeight) / format.h))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(box)
    return () => ro.disconnect()
  }, [format.w, format.h, actionHeight])

  return (
    <div ref={boxRef} className="flex h-full w-full flex-col items-center justify-center overflow-hidden">
      <div
        style={{ width: format.w * scale, height: format.h * scale }}
        className="relative shrink-0 rounded-[3px] shadow-[0_18px_50px_-12px_rgba(15,15,15,0.28)] ring-1 ring-black/10"
      >
        <div style={{ width: format.w, height: format.h, transform: `scale(${scale})`,
          transformOrigin: 'top right', position: 'absolute', top: 0, right: 0 }}>
          <PoemPage ref={pageRef} state={state} />
          {turn && (
            <div key={index} aria-hidden="true" className="page-turn" onAnimationEnd={() => setTurn(null)}
              style={{ transformOrigin: turn.forward ? 'right' : 'left' }}>
              <PoemPage state={turn.page} />
            </div>
          )}
        </div>
        {(onOpen || onRead) && (
          <button type="button" onClick={onOpen ?? onRead}
            aria-label={onOpen ? 'گشودن دیوان' : 'مطالعهٔ تمام‌صفحه'}
            className="absolute inset-0 flex items-end justify-center pb-[12%] focus-visible:outline-2">
            {onOpen && (
              <span className="rounded-full border border-[#f0c169]/60 bg-[#23142f] px-4 py-1.5 text-xs text-[#f6e7c8] shadow-md">
                گشودن دیوان ←
              </span>
            )}
          </button>
        )}
      </div>
      {actions && <div style={{ height: actionHeight }} className="relative grid shrink-0 place-items-center">{actions}</div>}
    </div>
  )
}
