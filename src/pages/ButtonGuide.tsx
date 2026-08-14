import { AlertTriangle, ArrowDown, Braces, Focus, Layers3, MousePointer2 } from 'lucide-react'
import { InspectorDiagram } from '../components/InspectorDiagram'
import { MethodComparison } from '../components/MethodComparison'
import { PageFrame, SectionHeading } from '../components/PageFrame'
import { ButtonRightRail } from '../components/RightRail'
import { StatePriority, StateSimulator } from '../components/StateSimulator'
import type { RouteKey } from '../data/wikiData'

const stateMeanings = [
  ['Normal', '操作可能。押下・選択・Pointer進入はない'],
  ['Highlighted', 'Pointerが内側。PressedでもSelectedでもない'],
  ['Pressed', 'Pointerの押下中'],
  ['Selected', 'EventSystemの現在選択Object'],
  ['Disabled', 'interactableや親CanvasGroupにより操作不能'],
]

const axes = [
  { icon: MousePointer2, name: 'Interaction', values: 'Normal / Hovered / Pressed / Focused / Disabled', visual: '背景色・押し込み・Focus Ring' },
  { icon: Focus, name: 'Semantic', values: 'Available / Locked / Owned / Equipped', visual: 'Lock・Check・装備中表示' },
  { icon: Braces, name: 'Async', values: 'Idle / Loading / Success / Error', visual: 'Spinner・入力遮断・Error' },
  { icon: Layers3, name: 'Attention', values: 'None / New / Recommended', visual: '通知点・New表示' },
]

export function ButtonGuide({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  return (
    <PageFrame
      category="入力・ボタン"
      title="ボタンの画像切替"
      summary="uGUI ButtonのSelectionStateとTransitionの動作"
      rail={<ButtonRightRail onNavigate={onNavigate} />}
      onNavigate={onNavigate}
    >
      <section className="lead-section">
        <SectionHeading id="conclusion">概要</SectionHeading>
        <p className="section-intro">uGUIのButtonはSelectableを継承し、入力状態から1つのSelectionStateを決定します。Transitionは、その状態に対応する表示をTarget GraphicまたはAnimatorへ反映します。</p>
        <StatePriority />
        <div className="warning-band">
          <AlertTriangle size={21} />
          <p><strong>Selected</strong> はゲーム上の「選択済み」ではなく、EventSystemのフォーカスです。</p>
        </div>
      </section>

      <nav className="anchor-nav" aria-label="この記事のセクション">
        <a href="#priority">SelectionState</a>
        <a href="#methods">Transition</a>
        <a href="#script-boundary">カスタム状態</a>
      </nav>

      <section className="article-section" id="priority">
        <SectionHeading>SelectionStateの評価順序</SectionHeading>
        <div className="editorial-split">
          <InspectorDiagram />
          <div className="state-copy">
            <p>Buttonは、PointerとEventSystemの状態から1つのSelectionStateを決定します。複数の条件が同時に成立する場合は、次の優先順位を使用します。</p>
            <div className="state-meaning-list">
              {stateMeanings.map(([name, meaning]) => (
                <div key={name}><strong>{name}</strong><span>{meaning}</span></div>
              ))}
            </div>
            <div className="misdiagnosis-note">
              <h3>Highlightedに遷移しない場合</h3>
              <p>クリック後にSelectedが維持されると、ポインターが範囲内にある場合もSelectedがHighlightedより優先されます。SpriteまたはPointerExitの設定とは別に、EventSystemの選択状態を確認します。</p>
            </div>
          </div>
        </div>
        <StateSimulator />
      </section>

      <section className="article-section" id="methods">
        <SectionHeading>Transition方式</SectionHeading>
        <MethodComparison />
      </section>

      <section className="article-section" id="script-boundary">
        <SectionHeading>カスタム状態とスクリプト</SectionHeading>
        <p className="section-intro">標準のSelectionStateに含まれないアプリケーション状態、非同期処理、複数要素の組み合わせには、スクリプトによる状態管理が必要です。</p>
        <div className="boundary-flow" aria-label="Script導入までの判断手順">
          {[
            ['1', '標準Transitionの適用', 'Color Tint / Sprite Swap / Animation'],
            ['2', 'アプリケーション状態', 'Locked / Owned / Equipped'],
            ['3', '非同期状態', 'Loading / Error / Retry'],
            ['4', '共通表示制御', 'Presenter + Visual Profile'],
          ].map(([number, title, body], index) => (
            <div className="boundary-step" key={number}>
              <span>{number}</span><div><strong>{title}</strong><p>{body}</p></div>{index < 3 && <ArrowDown size={18} />}
            </div>
          ))}
        </div>

        <div className="axes-section">
          <h3>状態軸の分離</h3>
          <p>入力、アプリケーション上の意味、非同期処理、注意表示を個別の状態軸として定義すると、表示要素を独立して合成できます。</p>
          <div className="axes-list">
            {axes.map((axis) => {
              const Icon = axis.icon
              return <div key={axis.name}><Icon size={20} /><strong>{axis.name}</strong><span>{axis.values}</span><small>{axis.visual}</small></div>
            })}
          </div>
        </div>

        <div className="ownership-band">
          <div><span>機能ロジック</span><strong>現在の状態を決定</strong><p>購入条件・通信・保存・入力方式</p></div>
          <ArrowDown size={22} />
          <div><span>共通UI基盤</span><strong>状態を表示へ変換</strong><p>優先順位・Presenter・Slot契約</p></div>
          <ArrowDown size={22} />
          <div><span>表示定義</span><strong>表示プロパティを設定</strong><p>Sprite・色・余白・速度・Animation</p></div>
        </div>

        <button className="next-guide" onClick={() => onNavigate('scripts')}>
          <span>関連項目</span>
          <strong>スクリプト実装の適用範囲</strong>
        </button>
      </section>
    </PageFrame>
  )
}
