import { HomePage } from './pages/HomePage'
import { portfolioRoutes } from './portfolioRoutes'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PortfolioLayout } from './components/Layout'
import { PortfolioProvider } from './data/PortfolioContext'
import { ScrollOnRouteChange } from './hooks/ScrollOnRouteChange'

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

export default function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter basename={routerBasename}>
        <ScrollOnRouteChange />
        <Routes>
          <Route element={<PortfolioLayout />}>
            <Route index element={<HomePage />} />
            {portfolioRoutes}
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </PortfolioProvider>
  )
}
