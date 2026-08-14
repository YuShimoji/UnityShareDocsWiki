import { ArrowDown, CheckCircle2, Code2 } from 'lucide-react'
import { PageFrame, SectionHeading } from '../components/PageFrame'
import { commonParts, type RouteKey } from '../data/wikiData'

const signals = ['条件分岐', '時間経過', '外部データ', '複数Objectの協調', '生成・破棄', '失敗・再試行']

export function ScriptBoundary({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  return (
    <PageFrame category="設計ガイド" title="スクリプト実装の適用範囲" summary="標準コンポーネントとカスタムスクリプトの責務分担" onNavigate={onNavigate}>
      <section className="lead-section">
        <SectionHeading>スクリプトを必要とする要件</SectionHeading>
        <div className="signal-equation">
          {signals.map((signal, index) => <div key={signal}><span>{signal}</span>{index < signals.length - 1 && <b>＋</b>}</div>)}
          <ArrowDown size={24} />
          <strong>該当する要件は、スクリプトによる状態管理または制御を必要とします</strong>
        </div>
      </section>
      <section className="article-section">
        <SectionHeading>状態判定と表示定義の分離</SectionHeading>
        <div className="responsibility-chain">
          <div><span>Feature Logic</span><strong>現在の状態を決定</strong></div><ArrowDown />
          <div><span>Presenter</span><strong>状態を表示定義へ変換</strong></div><ArrowDown />
          <div><span>Visual Profile</span><strong>表示プロパティを定義</strong></div>
        </div>
      </section>
      <section className="article-section">
        <SectionHeading>共通コンポーネントの候補</SectionHeading>
        <div className="common-parts">
          <div className="table-head"><span>共通コンポーネント</span><span>責務</span><span>入力</span></div>
          {commonParts.map(([name, responsibility, input]) => <div key={name}><Code2 size={17} /><strong>{name}</strong><span>{responsibility}</span><span>{input}</span></div>)}
        </div>
      </section>
      <section className="article-section">
        <SectionHeading>スクリプト追加時の確認項目</SectionHeading>
        <div className="check-grid">
          {['標準コンポーネントでは扱えない要件の記録', '他のPrefabにおける同一処理の有無', '状態判定と表示変更の分離', 'AnimatorまたはLayoutとの二重制御の防止', '無効化・破棄・再利用時の後処理'].map((item) => <label key={item}><input type="checkbox" /><CheckCircle2 size={18} /><span>{item}</span></label>)}
        </div>
      </section>
    </PageFrame>
  )
}
