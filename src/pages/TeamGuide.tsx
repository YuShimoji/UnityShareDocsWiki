import { ArrowRight, ClipboardCheck } from 'lucide-react'
import { PageFrame, SectionHeading } from '../components/PageFrame'
import type { RouteKey } from '../data/wikiData'

const questions = [
  ['用途と操作結果', '選択肢・成功 / 失敗・操作結果'],
  ['表示仕様', 'Sprite・色・余白・Animation・音'],
  ['構成単位', 'Prefab Root・Slot・Variant・Scene境界'],
  ['状態遷移の契機', '入力・進行度・通信結果・時間'],
  ['状態の所有者', 'Button・List・Player Data・Server'],
  ['ライフサイクル', 'Scene配置・生成・Pool・永続化'],
]

export function TeamGuide({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  return (
    <PageFrame category="設計ガイド" title="実装前に定義する設計項目" summary="オブジェクトの責務、表示、状態、ライフサイクルの定義" onNavigate={onNavigate}>
      <section className="lead-section">
        <SectionHeading>オブジェクトの設計項目</SectionHeading>
        <div className="team-questions">
          {questions.map(([question, answer], index) => <div key={question}><span>{String(index + 1).padStart(2, '0')}</span><strong>{question}</strong><p>{answer}</p></div>)}
        </div>
      </section>
      <section className="article-section">
        <SectionHeading>レビュー項目</SectionHeading>
        <div className="review-columns">
          {[
            ['新しいPrefab', ['生成と破棄の単位', '差し替え対象となるSlot', '親のScaleおよびActiveによる影響']],
            ['新しい状態', ['入力状態とアプリケーション状態の区別', '現在値を管理するオブジェクト', '複数状態が成立する場合の優先順位']],
            ['新しい素材', ['必要なレイヤーおよび透明余白', 'Pivot、PPU、命名規則', '補正処理と再書き出しの選択']],
          ].map(([title, items]) => <div key={title as string}><h3><ClipboardCheck size={19} />{title as string}</h3>{(items as string[]).map((item) => <p key={item}><ArrowRight size={15} />{item}</p>)}</div>)}
        </div>
      </section>
      <button className="next-guide" onClick={() => onNavigate('scripts')}><span>関連項目</span><strong>スクリプト実装の適用範囲</strong></button>
    </PageFrame>
  )
}
