import { Outlet } from 'react-router-dom'
import { SiteFooter, SiteHeader } from './SiteHeader'

export function PortfolioLayout() {
  return (
    <div className="desk-bg min-h-dvh">
      <SiteHeader />
      <main><Outlet /></main>
      <SiteFooter />
    </div>
  )
}
