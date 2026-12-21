import { useRef, useState } from 'react'
import { BRAND } from '../lib/brand'
import { Button } from './ui'

const url = new URL('fal/', BRAND.url).href
const text = 'یلدا مبارک! نیت کن و در دفتر فال حافظ بگیر.'

export default function FalInvite({ className }: { className: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState('')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setStatus('لینک دعوت کپی شد.')
    } catch {
      field.current?.focus()
      field.current?.select()
      setStatus('لینک را انتخاب و کپی کنید.')
    }
  }

  const share = async () => {
    try {
      await navigator.share({ title: 'فال حافظ در دفتر', text, url })
      setStatus('دعوت‌نامه به اشتراک گذاشته شد.')
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
      await copy()
    }
  }

  const invite = () => {
    setStatus('')
    dialog.current?.showModal()
    if (typeof navigator.share === 'function') void share()
    else void copy()
  }

  return (
    <>
      <button type="button" aria-haspopup="dialog" className={className} onClick={invite}>
        فال دوستا
        م رو هم بگیر
      </button>
      <dialog
        ref={dialog}
        aria-label="دعوت به فال حافظ"
        onKeyDown={(event) => event.stopPropagation()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-2xl bg-paper text-ink shadow-xl backdrop:bg-black/50 dark:bg-night-2 dark:text-night-ink"
      >
        <div className="flex flex-col gap-3 p-4 text-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-medium">دعوت به فال حافظ</h2>
            <button type="button" className="rounded-lg px-3 py-2 hover:bg-tan/10" onClick={() => dialog.current?.close()}>بستن</button>
          </div>
          <a href={url} target="_blank" rel="noreferrer">
            <img className="w-full rounded-xl" src={import.meta.env.BASE_URL + 'fal/cover.png'} alt="باز کردن دعوت‌نامهٔ فال حافظ" />
          </a>
          <p>این لینک رو برای دوستات بفرست تا خودشون نیت کنن و فال بگیرن.</p>
          <input ref={field} dir="ltr" readOnly aria-label="لینک دعوت" value={url}
            onClick={(event) => event.currentTarget.select()}
            className="w-full rounded-lg border border-line p-2 text-center dark:border-night-line" />
          <div className="flex gap-2">
            <Button className="flex-1" variant="primary" onClick={copy}>کپی لینک</Button>
            {typeof navigator.share === 'function' && (
              <Button className="flex-1" onClick={share}>اشتراک‌گذاری</Button>
            )}
          </div>
          <p role="status" className="min-h-5 text-center text-xs">{status}</p>
        </div>
      </dialog>
    </>
  )
}
