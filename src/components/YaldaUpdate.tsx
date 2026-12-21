import { useEffect, useRef, useState } from 'react'

const seenKey = 'daftar:seen:yalda-naardoon-v1'
const library = 'https://library.eranshahr.com'

function isNew() {
  try {
    return localStorage.getItem(seenKey) !== '1'
  } catch {
    return true
  }
}

interface Props {
  invited: boolean
  onDismiss: () => void
  onDraw: () => void
  onInvite: () => void
  pending: boolean
  message?: string
}

export default function YaldaUpdate({ invited, onDismiss, onDraw, onInvite, pending, message }: Props) {
  const [visible, setVisible] = useState(() => !invited && isNew())
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    dialog.querySelector('button')?.focus({ preventScroll: true })
    return () => dialog.close()
  }, [visible, invited])

  const dismiss = () => {
    if (pending) return
    if (invited) onDismiss()
    try {
      localStorage.setItem(seenKey, '1')
    } catch {
      // Storage may be disabled. Dismiss for this session anyway.
    }
    setVisible(false)
  }

  if (!visible && !invited) return null
  return (
    <dialog
      ref={ref}
      aria-labelledby="yalda-title"
      onCancel={(event) => { event.preventDefault(); dismiss() }}
      onKeyDown={(event) => event.stopPropagation()}
      onClick={(event) => { if (event.target === event.currentTarget) dismiss() }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[660px] overflow-y-auto rounded-3xl bg-paper text-ink shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm dark:bg-night-2 dark:text-night-ink"
    >
      <div className="grid sm:grid-cols-[1.2fr_1fr]">
        <a href={library} target="_blank" rel="noreferrer" className="grid place-items-center bg-white sm:col-start-2 sm:row-start-1">
          <img
            src={import.meta.env.BASE_URL + 'NaarDoonXDaftar.png'}
            width={1587}
            height={2245}
            alt="ناردون × دفتر"
            className="h-[min(32dvh,260px)] w-full object-contain sm:h-auto"
          />
        </a>
        <div className="flex flex-col justify-center gap-3 bg-[#fff9f3] p-5 text-[13px] leading-6 text-[#554032] sm:col-start-1 sm:row-start-1 sm:gap-4 sm:p-7 dark:bg-[#2b211f] dark:text-[#f3dfce]">
          <h2 id="yalda-title" className="text-xl font-bold text-[#9a213c] dark:text-rose-300">{invited ? 'به شب یلدای دفتر خوش آمدید' : 'یلدایتان گرم و روشن!'}</h2>
          {invited ? (
            <>
              <p>یکی از دوستانتان به یادتان بوده و شما را به فال حافظ دعوت کرده. چشم‌هایتان را ببندید، نیت کنید و دیوان را باز کنید.</p>
              <button type="button" disabled={pending} onClick={onDraw} className="min-h-11 rounded-xl bg-[#92243e] font-medium text-white disabled:opacity-60">
                {pending ? 'در حال گرفتن فال…' : 'فال حافظ بگیرم'}
              </button>
              <button type="button" disabled={pending} onClick={dismiss}>ورود به دفتر</button>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <p>امشب دور هم فال حافظ بگیرید و غزل را بلند بخوانید. می‌توانید فالتان را با جلد اناری به‌صورت PDF برای عزیزانتان بفرستید.</p>
                <p>برای آراستن شعرهایتان، ۶۰ نقش از کتابخانهٔ <a href={library} target="_blank" rel="noreferrer" className="font-bold underline underline-offset-4">ناردون</a> در بخش «چیدمان» منتظرتان است.</p>
                <p>قلم تازهٔ «نوتو سنس عربی» را هم امتحان کنید.</p>
              </div>
              <button type="button" onClick={dismiss} className="min-h-11 rounded-xl bg-[#92243e] px-4 py-2 font-medium text-white transition hover:bg-[#761a32]">
                ورود به دفتر
              </button>
              <button type="button" className="font-medium text-[#92243e] dark:text-rose-300" onClick={onInvite}>
                دوستانتان را به گرفتن فال حافظ دعوت کنید
              </button>
            </>
          )}
          {message && <p role="status" className="text-center text-xs">{message}</p>}
        </div>
      </div>
    </dialog>
  )
}
