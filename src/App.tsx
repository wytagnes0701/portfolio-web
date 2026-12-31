import { portfolioRoutes } from './portfolioRoutes'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedLayout } from './components/Layout'
import { PortfolioProvider } from './data/PortfolioContext'
import { ScrollOnRouteChange } from './hooks/ScrollOnRouteChange'
import { LoginPage } from './pages/LoginPage'
import { SplashPage } from './pages/SplashPage'

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

export default function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter basename={routerBasename}>
        <ScrollOnRouteChange />
        <Routes>
          <Route path="/" element={<SplashPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedLayout />}>
            {portfolioRoutes}
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </PortfolioProvider>
  )
}
