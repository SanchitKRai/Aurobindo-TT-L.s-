import { useEffect, useRef, useState } from 'react'

interface InstallPrompt extends Event {
  prompt(): Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const standalone = window.matchMedia('(display-mode: standalone)')
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
const android = /Android/.test(navigator.userAgent)
const guides = [
  ['Android', 'In Chrome, tap ⋮ and choose Add to Home screen or Install app. Confirm Install.'],
  ['iPhone or iPad', 'Open this page in Safari. Tap Share, then Add to Home Screen. Turn on Open as Web App if shown, then tap Add.'],
  ['Computer', 'In Chrome or Edge, select the install icon in the address bar or the install option in the browser menu. On a Mac with Safari, choose File → Add to Dock.'],
]
const device = ios ? 1 : android ? 0 : 2

// Capture the one-use event even if it arrives before React mounts.
let pending: InstallPrompt | null = null
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault()
  pending = event as InstallPrompt
})

export default function InstallApp() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [available, setAvailable] = useState(!!pending)
  const [installed, setInstalled] = useState(standalone.matches ||
    !!(navigator as Navigator & { standalone?: boolean }).standalone)
  const [busy, setBusy] = useState(false)
  const [offline, setOffline] = useState(!navigator.onLine)

  useEffect(() => {
    const ready = () => setAvailable(!!pending)
    const done = () => {
      pending = null
      dialog.current?.close()
      setInstalled(true)
    }
    const network = () => setOffline(!navigator.onLine)
    const sync = () => {
      if (location.hash === '#install' && !installed) dialog.current?.showModal()
      else dialog.current?.close()
    }
    ready()
    sync()
    window.addEventListener('hashchange', sync)
    window.addEventListener('beforeinstallprompt', ready)
    window.addEventListener('appinstalled', done)
    window.addEventListener('online', network)
    window.addEventListener('offline', network)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('beforeinstallprompt', ready)
      window.removeEventListener('appinstalled', done)
      window.removeEventListener('online', network)
      window.removeEventListener('offline', network)
    }
  }, [installed])

  async function install() {
    if (!pending) {
      location.hash = 'install'
      return
    }
    const event = pending
    pending = null
    setBusy(true)
    setAvailable(false)
    try {
      const result = await event.prompt()
      if (result?.outcome === 'accepted') dialog.current?.close()
    } catch {
      location.hash = 'install'
    } finally {
      setBusy(false)
    }
  }

  const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-[9px] border border-ink bg-cobalt px-4 text-sm font-bold text-white shadow-[3px_3px_0_#181a23] transition-transform motion-safe:hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer'
  return <>
    {!installed && <button type="button" className={button} onClick={install} disabled={busy}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>
      Install app
    </button>}
    {offline && <p role="status" className="text-sm font-semibold">Offline · Showing your saved timetable</p>}
    <dialog ref={dialog} aria-labelledby="install-title"
      onClose={() => {
        if (location.hash === '#install') history.replaceState(null, '', location.pathname + location.search)
      }}
      className="m-auto w-[min(92vw,440px)] max-h-[90dvh] overflow-y-auto rounded-[20px] border border-ink bg-paper p-6 text-ink shadow-[5px_6px_0_#2449e7] backdrop:bg-black/45">
      <div className="flex items-start justify-between">
        <img src="/calendar-192.png" width="56" height="56" alt="" className="rounded-xl" />
        <form method="dialog"><button aria-label="Close" className="size-11 cursor-pointer rounded-full border border-ink text-xl">×</button></form>
      </div>
      <h2 id="install-title" className="mt-4 font-display text-3xl font-bold tracking-tight">Install timetable</h2>
      <p className="mt-2 mb-5 leading-relaxed">Open your weekly schedule from the Timetable icon. Load it online once to save it for offline use.</p>
      {available && <button type="button" className={button} onClick={install} disabled={busy}>Install now</button>}
      {[device, ...[0,1,2].filter(i => i !== device)].map(i =>
        <details key={i} open={i === device} className="mt-3 rounded-xl border border-[#d3cabe] bg-[#fffcf5] p-3">
          <summary className="cursor-pointer font-bold text-cobalt">{guides[i][0]}</summary>
          <p className="mt-2 text-sm leading-relaxed">{guides[i][1]}</p>
        </details>
      )}
      <p className="mt-4 text-sm text-[#565350]">Already installed? Look for Timetable on your home screen or in your apps.</p>
    </dialog>
  </>
}
