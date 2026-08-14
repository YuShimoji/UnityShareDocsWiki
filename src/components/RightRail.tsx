import { ExternalLink, FileText, Image } from 'lucide-react'
import type { RouteKey } from '../data/wikiData'

export function ButtonRightRail({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  const sources = [
    ['Unity Manual: Button', 'https://docs.unity3d.com/Packages/com.unity.ugui@2.0/manual/script-Button.html'],
    ['Unity Manual: Transition', 'https://docs.unity3d.com/Packages/com.unity.ugui@1.0/manual/script-SelectableTransition.html'],
    ['uGUI Source: Selectable.cs', 'https://github.com/Unity-Technologies/uGUI/blob/main/com.unity.ugui/Runtime/UGUI/UI/Core/Selectable.cs'],
  ]

  return (
    <div className="rail-stack">
      <section className="rail-section rail-conclusion">
        <h2>概要</h2>
        <p>Buttonは、入力状態を1つのSelectionStateとして評価します。</p>
        <p>Transitionは、SelectionStateに対応する表示をTarget Graphicへ反映します。</p>
      </section>
      <section className="rail-section">
        <h2>関連リファレンス</h2>
        <div className="source-list">
          {sources.map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              <FileText size={17} />
              <span>{label}</span>
              <ExternalLink size={13} />
            </a>
          ))}
        </div>
      </section>
      <section className="rail-section">
        <h2>図版の種別</h2>
        <p>本文のInspectorは、項目間の関係を示す概略図です。実画面の撮影条件と注釈規則は別ページに記載しています。</p>
        <button className="rail-link" onClick={() => onNavigate('image-policy')}>
          <Image size={16} />図版および注釈のガイドライン
        </button>
      </section>
      <section className="rail-section rail-meta">
        <h2>基準</h2>
        <p>対象: uGUI / Unity 2022 LTS以降</p>
      </section>
    </div>
  )
}
