import { ArrowDown, Check, Eye, LayoutGrid, Move3d, Package, RefreshCw, Settings2 } from 'lucide-react'
import { PageFrame, SectionHeading } from '../components/PageFrame'
import { groupingRows, type RouteKey } from '../data/wikiData'

export function GroupingGuide({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  const questions = [
    ['座標変換を共有', 'Transform Parent', Move3d],
    ['生成と破棄を共有', 'Prefab Root', Package],
    ['表示状態を共有', 'View / Presenter', Eye],
    ['設定データを共有', 'Profile / ScriptableObject', Settings2],
    ['配置規則を共有', 'Layout Group', LayoutGrid],
  ] as const
  return (
    <PageFrame category="UI・レイアウト" title="オブジェクトの構成単位" summary="Transform、Prefab、Sceneが共有する責務とライフサイクル" onNavigate={onNavigate}>
      <section className="lead-section">
        <SectionHeading>構成目的とUnityの機能</SectionHeading>
        <div className="grouping-table" role="table">
          <div className="table-head" role="row"><span>構成目的</span><span>Unityの機能</span><span>共有される責務</span></div>
          {groupingRows.map(([wish, tool, meaning]) => <div role="row" key={wish}><span>{wish}</span><strong>{tool}</strong><em>{meaning}</em></div>)}
        </div>
        <p className="memory-line">Transformの親子関係は座標変換、Prefabは生成単位、Sceneはロード単位を共有します。</p>
      </section>
      <section className="article-section">
        <SectionHeading>構成単位を決定する基準</SectionHeading>
        <div className="question-flow">
          {questions.map(([question, answer, Icon], index) => (
            <div key={question}><span><Icon size={20} /></span><strong>{question}</strong><p>{answer}</p>{index < questions.length - 1 && <ArrowDown size={18} />}</div>
          ))}
        </div>
      </section>
      <section className="article-section">
        <SectionHeading>親オブジェクトの影響範囲</SectionHeading>
        <div className="case-study">
          <pre>{`MenuRoot
├─ ButtonA
├─ ButtonB
├─ CharacterPreview
└─ TemporaryEffects`}</pre>
          <div><h3>親のプロパティは子オブジェクトへ伝播する</h3><p>MenuRootのScaleとActiveは、ButtonだけでなくPreview、Layout、Particleにも影響します。Hierarchyは、座標変換と有効状態の継承関係を定義します。</p><ul><li><Check size={16} />表示制御と座標制御の親を分離</li><li><Check size={16} />命名と並び順による一覧性の確保</li><li><Check size={16} />Prefab ModeとScene境界による編集範囲の分離</li></ul></div>
        </div>
      </section>
      <button className="next-guide" onClick={() => onNavigate('growth')}><span>関連項目</span><strong><RefreshCw size={18} />要件の拡張と実装範囲</strong></button>
    </PageFrame>
  )
}
