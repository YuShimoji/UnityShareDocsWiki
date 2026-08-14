import { Command, Menu, Search, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { navItems, type RouteKey, routeTitles, searchExtras, symptoms } from '../data/wikiData'

type Props = {
  route: RouteKey
  open: boolean
  onClose: () => void
  onNavigate: (route: RouteKey) => void
  query: string
  onQueryChange: (query: string) => void
}

export function Sidebar({ route, open, onClose, onNavigate, query, onQueryChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const normalized = query.trim().toLocaleLowerCase('ja')
  const results = normalized
    ? [
        ...symptoms.map((item) => ({ label: item.wish, meta: item.first, route: item.route })),
        ...searchExtras.map((item) => ({ label: item.wish, meta: item.first, route: item.route })),
        ...Object.entries(routeTitles).map(([key, label]) => ({ label, meta: 'ガイド', route: key as RouteKey })),
      ]
        .filter((item) => `${item.label} ${item.meta}`.toLocaleLowerCase('ja').includes(normalized))
        .slice(0, 6)
    : []

  const go = (next: RouteKey) => {
    onNavigate(next)
    onQueryChange('')
    onClose()
  }

  return (
    <>
      {open && <button className="sidebar-scrim" onClick={onClose} aria-label="メニューを閉じる" />}
      <aside className={`sidebar ${open ? 'is-open' : ''}`} aria-label="Wikiナビゲーション">
        <div className="sidebar-brand-row">
          <button className="mobile-menu-button" onClick={onClose} aria-label="メニューを閉じる">
            <X size={24} />
          </button>
          <button className="wordmark" onClick={() => go('buttons')}>
            Unity実装ガイド
          </button>
        </div>

        <div className="search-wrap">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="キーワードを検索"
            aria-label="キーワードを検索"
          />
          <kbd>/</kbd>
          {results.length > 0 && (
            <div className="search-results" role="listbox" aria-label="検索結果">
              {results.map((result, index) => (
                <button key={`${result.label}-${index}`} onClick={() => go(result.route)} role="option">
                  <span>{result.label}</span>
                  <small>{result.meta}</small>
                </button>
              ))}
            </div>
          )}
        </div>

        <nav className="primary-nav">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = route === item.route || (route === 'scripts' && item.route === 'team')
            return (
              <button
                key={item.route}
                className={active ? 'active' : ''}
                onClick={() => go(item.route)}
                aria-current={active ? 'page' : undefined}
              >
                <Icon size={21} strokeWidth={1.7} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <button className="quick-search" onClick={() => inputRef.current?.focus()}>
          <span><Command size={15} />K</span>
          サイト内検索
        </button>
      </aside>
    </>
  )
}

export function MobileTopBar({ onOpen, onSearch }: { onOpen: () => void; onSearch: () => void }) {
  return (
    <header className="mobile-topbar">
      <button onClick={onOpen} aria-label="メニューを開く"><Menu size={26} /></button>
      <span>Unity実装ガイド</span>
      <button onClick={onSearch} aria-label="検索を開く"><Search size={25} /></button>
    </header>
  )
}
