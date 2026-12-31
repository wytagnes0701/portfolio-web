import { useEffect, useState, type ReactNode } from 'react'
import { PortfolioContext } from './portfolio-context'
import { parseSnapshot } from './snapshot'
import type { PortfolioSnapshot, YoutubeLiveData } from './types'
import { emptyYoutubeSocial, fetchYoutubeLive } from './youtube'

async function readPublicPortfolio(signal: AbortSignal) {
  const base = import.meta.env.VITE_FIREBASE_DATABASE_URL?.replace(/\/$/, '')
  if (!base) throw new Error('Missing database URL')
  const response = await fetch(`${base}/publicPortfolio.json`, {
    signal, credentials: 'omit', cache: 'no-store',
  })
  if (!response.ok) throw new Error('Portfolio unavailable')
  return parseSnapshot(await response.json())
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<PortfolioSnapshot | null>(null)
  const [live, setLive] = useState<YoutubeLiveData | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 15000)
    let active = true
    readPublicPortfolio(controller.signal).then(data => {
      if (active) setSnapshot(data)
    }).catch(() => {
      if (active) setFailed(true)
    }).finally(() => window.clearTimeout(timer))
    return () => {
      active = false
      controller.abort()
      window.clearTimeout(timer)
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
      youtubeSocial: { ...emptyYoutubeSocial, channelUrl: 'https://www.youtube.com/' + handle },
      liveStats: live?.stats ?? null,
      liveVideos: live?.videos ?? [],
      getProject: id => snapshot.portfolios.find(item => item.id === id),
      async resolveGallery(item) { return item.cover ? [item.cover, ...item.imgURL] : item.imgURL },
    }}>
      {children}
    </PortfolioContext.Provider>
  )
}
