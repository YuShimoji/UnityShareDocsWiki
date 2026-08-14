import { useEffect, useRef, useState } from 'react'
import { Sidebar, MobileTopBar } from './components/Sidebar'
import type { RouteKey } from './data/wikiData'
import { AssetGuide } from './pages/AssetGuide'
import { ButtonGuide } from './pages/ButtonGuide'
import { ComponentMap } from './pages/ComponentMap'
import { GroupingGuide } from './pages/GroupingGuide'
import { GrowthGuide } from './pages/GrowthGuide'
import { ImagePolicy } from './pages/ImagePolicy'
import { ScriptBoundary } from './pages/ScriptBoundary'
import { SymptomMap } from './pages/SymptomMap'
import { TeamGuide } from './pages/TeamGuide'

const isRouteKey = (value: string): value is RouteKey => ['buttons', 'symptoms', 'grouping', 'growth', 'components', 'assets', 'scripts', 'team', 'image-policy'].includes(value)

function readRoute(): RouteKey {
  const value = window.location.hash.replace(/^#\/?/, '')
  return isRouteKey(value) ? value : 'buttons'
}

export default function App() {
  const [route, setRoute] = useState<RouteKey>(readRoute)
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const shellRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 })
  }, [route])

  const navigate = (next: RouteKey) => {
    if (next === route) window.scrollTo({ top: 0, behavior: 'smooth' })
    else window.location.hash = `/${next}`
    setRoute(next)
    window.scrollTo({ top: 0 })
  }

  const openSearch = () => {
    setMenuOpen(true)
    window.setTimeout(() => shellRef.current?.querySelector<HTMLInputElement>('.search-wrap input')?.focus(), 80)
  }

  const props = { onNavigate: navigate }
  const page = {
    buttons: <ButtonGuide {...props} />,
    symptoms: <SymptomMap {...props} />,
    grouping: <GroupingGuide {...props} />,
    growth: <GrowthGuide {...props} />,
    components: <ComponentMap {...props} />,
    assets: <AssetGuide {...props} />,
    scripts: <ScriptBoundary {...props} />,
    team: <TeamGuide {...props} />,
    'image-policy': <ImagePolicy {...props} />,
  }[route]

  return (
    <div className="app-shell" ref={shellRef}>
      <a className="skip-link" href="#main-content">本文へ移動</a>
      <MobileTopBar onOpen={() => setMenuOpen(true)} onSearch={openSearch} />
      <Sidebar route={route} open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={navigate} query={query} onQueryChange={setQuery} />
      <div className="content-shell">{page}</div>
    </div>
  )
}
