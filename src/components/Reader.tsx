import { useEffect, useRef, type ReactNode } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from './Icons'
import { toFa } from '../lib/poem'

interface Props {
  index: number
  count: number
  turn: (delta: number) => void
  close: () => void
  children: ReactNode
  redraw: ReactNode
  message?: string
}

export default function Reader({ index, count, turn, close, children, redraw, message }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  useEffect(() => {
    const node = dialog.current!
    node.showModal()
    return () => node.close()
  }, [])
  const move = (step: number) => {
    if (index + step >= 0 && index + step < count) turn(step)
  }
  const control = 'grid size-11 place-items-center rounded-xl hover:bg-white/10 disabled:opacity-25'
  return (
    <dialog
      ref={dialog}
      aria-label="مطالعهٔ تمام‌صفحه"
      onCancel={close}
      onKeyDown={(e) => {
        e.stopPropagation()
        if (e.key === 'ArrowLeft') move(1)
        if (e.key === 'ArrowRight') move(-1)
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-[#16121b] text-[#f6e7c8] backdrop:bg-black"
    >
      <div className="flex h-full flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
        <header className="flex items-center justify-between gap-2 px-3 py-1 text-sm">
          <button type="button" onClick={close} className="min-h-11 rounded-xl px-3 hover:bg-white/10">بستن</button>
          {redraw}
        </header>
        <div
          className="relative min-h-0 flex-1 touch-pan-y overflow-hidden"
          onTouchStart={(e) => {
            const t = e.touches[0]
            start.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null
          }}
          onTouchCancel={() => { start.current = null }}
          onTouchEnd={(e) => {
            const origin = start.current
            start.current = null
            if (!origin) return
            const dx = e.changedTouches[0].clientX - origin.x
            const dy = e.changedTouches[0].clientY - origin.y
            if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.4)) move(dx > 0 ? 1 : -1)
          }}
        >
          {children}
          {message && <p role="status" className="pointer-events-none absolute inset-x-0 bottom-14 mx-auto w-fit rounded-xl bg-black/85 px-4 py-2 text-sm">{message}</p>}
        </div>
        <nav className="flex items-center justify-center gap-5 py-1 [--icon-line:currentColor]">
          <button className={control} aria-label="صفحهٔ قبل" disabled={!index} onClick={() => move(-1)}><ChevronRightIcon /></button>
          <span aria-live="polite" className="text-sm">{toFa(index + 1)} از {toFa(count)}</span>
          <button className={control} aria-label="صفحهٔ بعد" disabled={index === count - 1} onClick={() => move(1)}><ChevronLeftIcon /></button>
        </nav>
      </div>
    </dialog>
  )
}
