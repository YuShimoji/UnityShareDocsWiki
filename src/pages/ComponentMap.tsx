import { useMemo, useState } from 'react'
import { Filter, Search } from 'lucide-react'
import { PageFrame, SectionHeading } from '../components/PageFrame'
import { componentRows, type ComponentRow, type RouteKey } from '../data/wikiData'

const groups: Array<'すべて' | ComponentRow['group']> = ['すべて', '構造', '表示', '配置', '入力', '演出', '接続']

export function ComponentMap({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  const [group, setGroup] = useState<(typeof groups)[number]>('すべて')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => componentRows.filter((item) => {
    const groupMatch = group === 'すべて' || item.group === group
    const queryMatch = `${item.name} ${item.use} ${item.boundary}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())
    return groupMatch && queryMatch
  }), [group, query])

  return (
    <PageFrame category="リファレンス" title="主要コンポーネント一覧" summary="制作で使用する主なコンポーネントと、追加設計が必要となる条件" onNavigate={onNavigate}>
      <section className="lead-section">
        <div className="component-tools">
          <label><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="名前または用途で検索" /></label>
          <div className="filter-row" aria-label="分類"><Filter size={17} />{groups.map((item) => <button className={item === group ? 'active' : ''} onClick={() => setGroup(item)} key={item}>{item}</button>)}</div>
        </div>
      </section>
      <section className="article-section">
        <SectionHeading>{group === 'すべて' ? '主要コンポーネント' : `${group}関連`}</SectionHeading>
        <div className="component-list">
          <div className="table-head"><span>分類</span><span>コンポーネント / アセット</span><span>主な用途</span><span>追加設計が必要な条件</span></div>
          {filtered.map((item) => <div key={item.name}><em>{item.group}</em><strong>{item.name}</strong><span>{item.use}</span><span>{item.boundary}</span></div>)}
          {filtered.length === 0 && <p className="empty-result">該当する項目はありません。</p>}
        </div>
      </section>
    </PageFrame>
  )
}
