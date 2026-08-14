import { Check, Minus } from 'lucide-react'

const methods = [
  { name: 'Color Tint', fit: '状態別の色変更', designer: 'Inspector', scope: 'Target Graphic 1つ', note: '色以外のプロパティは対象外' },
  { name: 'Sprite Swap', fit: '状態別のSprite変更', designer: 'Inspector', scope: 'Image 1つ', note: '複数のGraphicは対象外' },
  { name: 'Animation', fit: '複数プロパティの同時変更', designer: 'Animation Clip', scope: '対象Hierarchy', note: 'Hierarchyとプロパティパスに依存' },
  { name: 'Common Presenter', fit: 'アプリケーション固有の状態', designer: 'Visual Profile', scope: '定義済みの表示Slot', note: '共通コンポーネントの実装が必要' },
]

export function MethodComparison() {
  return (
    <div className="comparison-wrap">
      <table className="comparison-table">
        <thead><tr><th>方式</th><th>適用範囲</th><th>表示定義</th><th>作用対象</th><th>制約</th></tr></thead>
        <tbody>
          {methods.map((method) => (
            <tr key={method.name} className={method.name === 'Sprite Swap' ? 'recommended' : ''}>
              <th>{method.name}{method.name === 'Sprite Swap' && <span className="sr-only">（標準的な画像切替）</span>}</th>
              <td>{method.fit}</td>
              <td><Check size={16} />{method.designer}</td>
              <td>{method.scope}</td>
              <td>{method.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="comparison-hint"><Minus size={17} />単一のImageを状態別に切り替える場合はSprite Swapを使用します。複数要素またはアプリケーション固有の状態は、AnimationまたはPresenterで扱います。</p>
    </div>
  )
}
