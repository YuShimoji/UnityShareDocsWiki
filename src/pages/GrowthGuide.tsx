import { ArrowDown, ArrowRight } from 'lucide-react'
import { PageFrame, SectionHeading } from '../components/PageFrame'
import { growthStages, type RouteKey } from '../data/wikiData'

export function GrowthGuide({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  return (
    <PageFrame category="設計ガイド" title="要件の拡張と実装範囲" summary="要件の段階に応じた設定、コンポーネント、スクリプトの適用範囲" onNavigate={onNavigate}>
      <section className="lead-section">
        <SectionHeading>実装段階</SectionHeading>
        <div className="growth-ladder">
          {growthStages.map((stage, index) => (
            <div key={stage.level}><span>{stage.level}</span><strong>{stage.title}</strong><small>{stage.example}</small>{index < growthStages.length - 1 && <ArrowDown size={18} />}</div>
          ))}
        </div>
      </section>
      <section className="article-section">
        <SectionHeading>段階ごとに追加される要件</SectionHeading>
        <div className="growth-table">
          <div className="table-head"><span>段階</span><span>主な実装箇所</span><span>追加要件</span></div>
          {growthStages.map((stage) => <div key={stage.level}><strong>{stage.level} {stage.title}</strong><span>{stage.place}</span><span>{stage.adds}</span></div>)}
        </div>
      </section>
      <section className="article-section">
        <SectionHeading>Button要件の拡張例</SectionHeading>
        <div className="button-growth">
          {[
            ['Imageによる表示', 'Image', 'L0'], ['Buttonによる入力', 'Button', 'L1'], ['Transitionによる状態表示', 'Transition', 'L2'],
            ['Locked状態', 'Feature Logic + Presenter', 'L3'], ['Loading状態', 'Async Presenter', 'L4'], ['複数画面での再利用', 'Prefab + Visual Profile', 'L5'],
          ].map(([request, tool, level]) => <button key={request} onClick={() => onNavigate(level === 'L2' ? 'buttons' : level === 'L0' || level === 'L1' ? 'components' : 'scripts')}><span>{level}</span><strong>{request}</strong><p>{tool}</p><ArrowRight size={17} /></button>)}
        </div>
      </section>
    </PageFrame>
  )
}
