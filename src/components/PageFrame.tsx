import { ChevronRight, Home } from 'lucide-react'
import type { ReactNode } from 'react'
import type { RouteKey } from '../data/wikiData'

type Props = {
  category: string
  title: string
  summary: string
  children: ReactNode
  rail?: ReactNode
  onNavigate: (route: RouteKey) => void
}

export function PageFrame({ category, title, summary, children, rail, onNavigate }: Props) {
  return (
    <div className={`page-grid ${rail ? 'with-rail' : ''}`}>
      <main id="main-content" className="article" tabIndex={-1}>
        <nav className="breadcrumbs" aria-label="パンくずリスト">
          <button onClick={() => onNavigate('symptoms')} aria-label="要件別リファレンスへ移動"><Home size={16} /></button>
          <ChevronRight size={15} />
          <span>{category}</span>
        </nav>
        <header className="article-header">
          <h1>{title}</h1>
          <p>{summary}</p>
        </header>
        {children}
      </main>
      {rail && <aside className="article-rail">{rail}</aside>}
    </div>
  )
}

export function SectionHeading({ children, id }: { children: ReactNode; id?: string }) {
  return <h2 className="section-heading" id={id}>{children}</h2>
}
