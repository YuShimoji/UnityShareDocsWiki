import { ArrowDown, Check, FileWarning, RefreshCw } from 'lucide-react'
import { PageFrame, SectionHeading } from '../components/PageFrame'
import type { RouteKey } from '../data/wikiData'

const cases = [
  ['Sprite間で表示サイズが異なる', 'Import / PPU / RectTransform', 'Scene単位のScale補正を避ける'],
  ['UI背景の角が変形する', '9-slice または素材', '通常のScaleは角領域にも適用される'],
  ['透明余白による位置ずれ', '元画像 / Sprite Editor', 'Transform補正は素材差し替え時に再調整が必要'],
  ['統合画像の一部を個別に動かす', '素材のレイヤー分解', '統合済みの画像から独立要素は復元できない'],
  ['状態画像に適用条件が定義されていない', 'Feature Logic', '素材は適用条件を保持しない'],
  ['同一の補正処理が複数箇所に存在', '共通Adapter', '共通の素材規格または変換処理を定義'],
]

export function AssetGuide({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  return (
    <PageFrame category="設計ガイド" title="素材仕様の差異への対応" summary="素材要件と実装要件の差異を、適切な処理箇所へ割り当てる方法" onNavigate={onNavigate}>
      <section className="lead-section">
        <SectionHeading>対応方法の選択</SectionHeading>
        <div className="decision-pipe">
          {[
            ['インポート設定で統一可能', 'Preset / Import設定'],
            ['同一用途で繰り返し発生', 'Prefab / Profile / 共通Adapter'],
            ['必要な要素が素材に含まれる', '機能固有の組み立て'],
            ['必要な要素が素材に含まれない', '再書き出し・再制作'],
          ].map(([question, answer], index) => <div key={question}><span>{index + 1}</span><strong>{question}</strong><p>{answer}</p>{index < 3 && <ArrowDown size={19} />}</div>)}
        </div>
      </section>
      <section className="article-section">
        <SectionHeading>差異の種類と対応箇所</SectionHeading>
        <div className="asset-cases">
          {cases.map(([symptom, place, reason]) => <div key={symptom}><FileWarning size={19} /><strong>{symptom}</strong><span>{place}</span><p>{reason}</p></div>)}
        </div>
      </section>
      <section className="article-section">
        <SectionHeading>一時的なアダプターの記録事項</SectionHeading>
        <div className="three-checks">
          {['対象とする仕様差異', '適用対象のPrefabまたは素材', '削除条件'].map((item) => <div key={item}><Check size={18} />{item}</div>)}
        </div>
        <p className="soft-note">一時的な処理には、適用範囲と削除条件を記録します。記録がない場合、恒久仕様との区別ができなくなります。</p>
      </section>
      <button className="next-guide" onClick={() => onNavigate('image-policy')}><span>関連項目</span><strong><RefreshCw size={18} />図版および注釈のガイドライン</strong></button>
    </PageFrame>
  )
}
