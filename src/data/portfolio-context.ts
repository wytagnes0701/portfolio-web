import type { PublicContacts } from './contacts'
import { createContext, useContext } from 'react'
import type {
  PortfolioItem,
  PortfolioSnapshot,
  YoutubeLiveStats,
  YoutubeLiveVideo,
  YoutubeSocial,
} from './types'

export type PortfolioContextValue = {
  snapshot: PortfolioSnapshot
  contacts?: PublicContacts
  youtubeSocial: YoutubeSocial
  liveStats: YoutubeLiveStats | null
  liveVideos: YoutubeLiveVideo[]
  getProject: (id: number) => PortfolioItem | undefined
  resolveGallery: (item: PortfolioItem) => Promise<string[]>
}

export const PortfolioContext = createContext<PortfolioContextValue | null>(null)

export function usePortfolio() {
  const context = useContext(PortfolioContext)
  if (!context) {
    throw new Error('usePortfolio must be used inside PortfolioProvider')
  }
  return context
}
