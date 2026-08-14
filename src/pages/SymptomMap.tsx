import { ArrowRight, Search } from 'lucide-react'
import { PageFrame, SectionHeading } from '../components/PageFrame'
import { symptoms, type RouteKey } from '../data/wikiData'

const categories = ['画面・UI', '入力・ボタン', '動き・演出', '物理・空間', '音・データ'] as const

export function SymptomMap({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  return (
    <PageFrame category="リファレンス" title="要件別リファレンス" summary="実装要件に対応するコンポーネントと、標準機能の適用範囲" onNavigate={onNavigate}>
      <div className="page-principle"><Search size={22} /><p>各項目は、<strong>主なコンポーネント</strong>、標準設定の適用範囲、追加実装が必要となる条件を示します。</p></div>
      {categories.map((category) => (
        <section className="article-section symptom-section" key={category}>
          <SectionHeading>{category}</SectionHeading>
          <div className="symptom-list">
            {symptoms.filter((item) => item.category === category).map((item) => (
              <button key={item.wish} onClick={() => onNavigate(item.route)}>
                <span className="symptom-question">{item.wish}</span>
                <span className="symptom-first"><small>主なコンポーネント</small><strong>{item.first}</strong></span>
                <span className="symptom-range"><small>標準設定の適用範囲</small>{item.setting}</span>
                <span className="symptom-boundary"><small>追加実装が必要な要件</small>{item.boundary}</span>
                <ArrowRight size={18} />
              </button>
            ))}
          </div>
        </section>
      ))}
    </PageFrame>
  )
}
