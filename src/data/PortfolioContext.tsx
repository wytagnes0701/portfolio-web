import { useEffect, useState, type ReactNode } from 'react'
import { PortfolioContext } from './portfolio-context'
import { parseContacts, type PublicContacts } from './contacts'
import { parseSnapshot } from './snapshot'
import type { PortfolioSnapshot, YoutubeLiveData } from './types'
import { emptyYoutubeSocial, fetchYoutubeLive } from './youtube'

async function readPublic(path: 'publicPortfolio' | 'publicContacts', signal: AbortSignal) {
  const base = import.meta.env.VITE_FIREBASE_DATABASE_URL?.replace(/\/$/, '')
  if (!base) throw new Error('Missing database URL')
  const response = await fetch(`${base}/${path}.json`, {
    signal, credentials: 'omit', cache: 'no-store',
  })
  if (!response.ok) throw new Error('Portfolio unavailable')
  return response.json() as Promise<unknown>
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [contacts, setContacts] = useState<PublicContacts>({})
  const [snapshot, setSnapshot] = useState<PortfolioSnapshot | null>(null)
  const [live, setLive] = useState<YoutubeLiveData | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let pending: AbortController | null = null
    let active = true
    async function refresh() {
      if (pending) return
      const controller = new AbortController()
      pending = controller
      const timer = window.setTimeout(() => controller.abort(), 15000)
      try {
        const raw = await readPublic('publicPortfolio', controller.signal)
        if (!raw || typeof raw !== 'object') throw new Error('Missing portfolio')
        const data = parseSnapshot(raw as Record<string, unknown>)
        if (active) {
          setSnapshot(previous => JSON.stringify(previous) === JSON.stringify(data) ? previous : data)
          setFailed(false)
        }
      } catch {
        if (active) setFailed(true)
      } finally {
        window.clearTimeout(timer)
        pending = null
      }
    }
    const refreshVisible = () => {
      if (!document.hidden) void refresh()
    }
    void refresh()
    const interval = window.setInterval(refreshVisible, 300000)
    document.addEventListener('visibilitychange', refreshVisible)
    return () => {
      active = false
      pending?.abort()
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', refreshVisible)
    }
  }, [attempt])

  useEffect(() => {
    const controller = new AbortController()
    async function refreshContacts() {
      try {
        const data = await readPublic('publicContacts', AbortSignal.any([
          controller.signal, AbortSignal.timeout(10000),
        ]))
        if (!controller.signal.aborted) setContacts(parseContacts(data))
      } catch {
        if (!controller.signal.aborted) setContacts({})
      }
    }
    const refreshVisible = () => { if (!document.hidden) void refreshContacts() }
    void refreshContacts()
    const timer = window.setInterval(refreshVisible, 300000)
    document.addEventListener('visibilitychange', refreshVisible)
    return () => {
      controller.abort()
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refreshVisible)
    }
  }, [attempt])

  const handle = snapshot?.youtubeChannel.handle
  const channelId = snapshot?.youtubeChannel.channelId
  useEffect(() => {
    if (!handle) return
    let active = true
    void fetchYoutubeLive(handle, channelId).then(data => {
      if (active) setLive(data)
    })
    return () => { active = false }
  }, [handle, channelId])

  if (!snapshot) return (
    <main className="desk-bg grid min-h-dvh place-content-center gap-5 p-6 text-center">
      {failed ? (
        <>
          <p role="alert">The portfolio couldn’t load. Check your connection and try again.</p>
          <button className="btn-plain" onClick={() => {
            setFailed(false)
            setAttempt(n => n + 1)
          }}>Try again</button>
          <a className="underline" href={import.meta.env.BASE_URL + 'demo.html'}>Browse sample projects</a>
        </>
      ) : <p role="status">Loading portfolio…</p>}
    </main>
  )

  return (
    <PortfolioContext.Provider value={{
      snapshot,
      contacts,
      youtubeSocial: {
        ...emptyYoutubeSocial,
        ...contacts,
        channelUrl: contacts.channelUrl || 'https://www.youtube.com/' + handle,
      },
      liveStats: live?.stats ?? null,
      liveVideos: live?.videos ?? [],
      getProject: id => snapshot.portfolios.find(item => item.id === id),
      async resolveGallery(item) { return item.cover ? [item.cover, ...item.imgURL] : item.imgURL },
    }}>
      {failed && (
        <div role="status" className="bg-paper p-3 text-center">
          Showing the last loaded portfolio.{' '}
          <button className="underline" onClick={() => setAttempt(n => n + 1)}>Retry update</button>
        </div>
      )}
      {children}
    </PortfolioContext.Provider>
  )
}
