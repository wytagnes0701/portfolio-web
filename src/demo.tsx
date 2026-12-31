import { ScrollOnRouteChange } from './hooks/ScrollOnRouteChange'
import { createRoot } from 'react-dom/client'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SiteHeader } from './components/SiteHeader'
import { PortfolioContext, type PortfolioContextValue } from './data/portfolio-context'
import { emptyYoutubeChannel, emptyYoutubeSocial } from './data/youtube'
import { portfolioRoutes } from './portfolioRoutes'
import './index.css'

// Keep the public sample independent of the signed-in provider and all cloud clients.
const samples = [
  ['Harbour Walk', '2023', 'Plan a waterfront walk with stops for sketches and coffee.'],
  ['Paper Trails', '2022', 'Organise a week of field notes into a pocket travel diary.'],
  ['Night Ferry', '2023', 'Follow the last ferry on an illustrated harbour map.'],
  ['Island Time', '2021', 'Compare island day trips at a glance.'],
  ['Quiet Peaks', '2022', 'Save a collection of quiet walks for the weekend.'],
  ['Blue Hour', '2021', 'Explore evening photography through a digital contact sheet.'],
]
const portfolios = samples.map(([title, year, description], id) => ({
  id, title, basicInfo: 'Date: ' + year + '\nPosition involved: Sample designer',
  description: [description], furtherInfo: [], tagIndex: id % 2 ? [1, 5] : [9],
  typeID: id % 2 ? 1 : 8, vidURL: [],
  cover: '/samples/' + id + '.svg', imgURL: ['/samples/' + ((id + 1) % samples.length) + '.svg'],
}))

const sample: PortfolioContextValue = {
  snapshot: {
    portfolios,
    workingExperience: ['Design', 'Engineering'].map((category, id) => ({
      id, category, year: [String(2023 - id)], title: [category + ' studio'],
      description: 'Sample role exploring accessible maps and travel journals.',
    })),
    education: [{ id: 0, year: '2021', title: 'Sample Academy', subTitle: 'Interaction design', description: 'A study of digital notebooks.' }],
    youtubeChannel: {
      ...emptyYoutubeChannel, channelName: 'Weekend Notes', slogan: 'Small trips from Hong Kong',
      description: 'Sample travel channel · Explore the tag controls with an empty video library.',
      pillars: ['行程規劃', '住宿評測', '交通攻略'], tags: ['京都', '東京', '大阪'],
    },
  },
  accountInfo: null, youtubeSocial: emptyYoutubeSocial, liveStats: null, liveVideos: [],
  loginEmail: '', isReady: true,
  async fetchConfig() {},
  async login() { throw new Error('Sign-in is disabled in the sample') },
  async logout() {},
  getProject: id => portfolios.find(item => item.id === id),
  async resolveGallery(item) { return item.cover ? [item.cover, ...item.imgURL] : item.imgURL },
}

createRoot(document.getElementById('root')!).render(
  <PortfolioContext.Provider value={sample}>
    <HashRouter>
      <ScrollOnRouteChange />
      <aside className="bg-techo-blue py-2 text-center text-sm text-ink">
        Sample data · <a className="underline" href={import.meta.env.BASE_URL}>Sign in to the portfolio</a>
      </aside>
      <SiteHeader />
      <main>
        <Routes>
          {portfolioRoutes}
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </main>
    </HashRouter>
  </PortfolioContext.Provider>,
)
