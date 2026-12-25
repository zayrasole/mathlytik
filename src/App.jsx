import { useEffect } from 'react'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import CountryPage from './pages/CountryPage.jsx'
import TrackPage from './pages/TrackPage.jsx'
import ChapterPage from './pages/ChapterPage.jsx'
import NotaPage from './pages/NotaPage.jsx'
import PracticePage from './pages/PracticePage.jsx'
import BossPage from './pages/BossPage.jsx'
import AuthPage from './pages/AuthPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { usePath, segments } from './lib/router.jsx'
import { getCountry, getTrack, getChapter } from './data/curriculum.js'
import { t } from './i18n.js'
import { navigate } from './lib/router.jsx'
import { readLastRoute, saveLastRoute } from './lib/lastRoute.js'

// URL structure: /:country/:track/:chapter/:station
//   /                                   country selector
//   /malaysia                           exam tracks for Malaysia
//   /malaysia/spm-matematik-1449        chapters
//   /malaysia/spm-matematik-1449/1449-01            chapter stations
//   /malaysia/spm-matematik-1449/1449-01/nota       Nota
//   /malaysia/spm-matematik-1449/1449-01/latih-tubi Latih Tubi
//   /malaysia/spm-matematik-1449/1449-01/boss       Boss
//   /auth                               sign in / sign up / sign out

const STATIONS = { nota: NotaPage, 'latih-tubi': PracticePage, boss: BossPage }

function resolve(path) {
  const parts = segments(path)
  if (parts.length === 0) return { page: 'home' }
  if (parts[0] === 'auth' && parts.length === 1) return { page: 'auth' }
  const country = getCountry(parts[0])
  if (!country) return { page: 'notfound' }
  if (parts.length === 1) return { page: 'country', country }
  const track = getTrack(country, parts[1])
  if (!track) return { page: 'notfound', country }
  if (parts.length === 2) return { page: 'track', country, track }
  const chapter = getChapter(track, parts[2])
  if (!chapter) return { page: 'notfound', country, track }
  if (parts.length === 3) return { page: 'chapter', country, track, chapter }
  if (parts.length === 4 && STATIONS[parts[3]]) return { page: parts[3], country, track, chapter }
  return { page: 'notfound', country, track, chapter }
}

export default function App() {
  const path = usePath()
  const r = resolve(path)
  const lang = r.track?.lang || r.country?.lang || 'en'
  const L = t(lang)

  useEffect(() => {
    document.documentElement.lang = lang === 'ms' ? 'ms' : lang === 'id' ? 'id' : 'en'
  }, [lang])

  useEffect(() => {
    if (r.country && r.track) saveLastRoute(r.country.slug, r.track.slug)
  }, [r.country, r.track])

  useEffect(() => {
    if (path !== '/') return
    const stay = new URLSearchParams(window.location.search).get('home') === '1'
    if (stay) return
    const saved = readLastRoute()
    if (saved) navigate(saved.path, { replace: true })
  }, [path])

  let view
  switch (r.page) {
    case 'home': view = <HomePage L={L} />; break
    case 'auth': view = <AuthPage L={L} />; break
    case 'country': view = <CountryPage country={r.country} />; break
    case 'track': view = <TrackPage country={r.country} track={r.track} />; break
    case 'chapter': view = <ChapterPage country={r.country} track={r.track} chapter={r.chapter} />; break
    case 'nota': view = <NotaPage country={r.country} track={r.track} chapter={r.chapter} />; break
    case 'latih-tubi': view = <PracticePage country={r.country} track={r.track} chapter={r.chapter} />; break
    case 'boss': view = <BossPage country={r.country} track={r.track} chapter={r.chapter} />; break
    default: view = <NotFoundPage L={L} />
  }

  return <Layout L={L} country={r.country} track={r.track}>{view}</Layout>
}
