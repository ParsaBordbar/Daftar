import { useState } from 'react'
import { YALDA_PICKS } from '../lib/picks'

interface Props {
  redraw: boolean
  busy: string | null
  onFal: () => void
  onInvite: () => void
  onPick: (url: string) => Promise<boolean>
}

export default function DailyPoems({ redraw, busy, onFal, onInvite, onPick }: Props) {
  const [open, setOpen] = useState(false)
  const box = 'rounded-xl border border-line/70 bg-paper shadow-sm dark:border-night-line dark:bg-night'

  return (
    <aside className="ml-3 mt-3 flex max-h-[42%] w-56 max-w-[calc(100%-1.5rem)] shrink-0 flex-col gap-2 self-end overflow-y-auto pb-1 lg:my-4 lg:ml-4 lg:max-h-none lg:self-stretch">
      <div className={`${box} p-1.5`}>
        <button
          type="button"
          disabled={busy !== null}
          onClick={onFal}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#482339] px-2 py-2 text-sm font-medium text-[#fff0d4] transition hover:bg-[#642941] disabled:opacity-60"
        >
          <img src={`${import.meta.env.BASE_URL}decor/anar.png`} alt="" width="28" height="28" />
          {busy === 'fal' ? 'در حال گرفتن فال…' : redraw ? 'فال دوباره' : 'فال حافظ'}
        </button>
        <button
          type="button"
          onClick={onInvite}
          className="mt-1 w-full rounded-lg py-2 text-center text-xs leading-5 text-[#79223d] transition hover:bg-tan/10 dark:text-rose-200"
        >
          دوستانتان را به گرفتن فال حافظ دعوت کنید
        </button>
      </div>
      <section className={box}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="daily-poems"
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-3 text-[13px] font-medium hover:bg-tan/10"
        >
          شعرهای پیشنهادی امروز
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className={open ? 'rotate-180' : ''}>
            <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        </button>
        <div id="daily-poems" hidden={!open} className="divide-y divide-tan/20 px-2 pb-2">
          {YALDA_PICKS.map(({ fullUrl, excerpt, poet, title }) => (
            <button
              key={fullUrl}
              type="button"
              disabled={busy !== null}
              onClick={async () => {
                if (await onPick(fullUrl)) setOpen(false)
              }}
              className="block w-full rounded-lg px-2 py-2 text-right text-[13px] leading-6 hover:bg-tan/10 disabled:opacity-60"
            >
              {excerpt}
              <span className="block text-[11px] text-ink-2 dark:text-night-ink-2">
                {busy === fullUrl ? 'در حال دریافت…' : `${poet} · ${title}`}
              </span>
            </button>
          ))}
        </div>
      </section>
    </aside>
  )
}
