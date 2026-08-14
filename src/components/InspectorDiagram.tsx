export function InspectorDiagram() {
  const spriteRows = [
    ['Highlighted Sprite', 'btn_highlighted'],
    ['Pressed Sprite', 'btn_pressed'],
    ['Selected Sprite', 'btn_selected'],
    ['Disabled Sprite', 'btn_disabled'],
  ]

  return (
    <figure className="inspector-figure" aria-labelledby="inspector-title">
      <figcaption id="inspector-title">
        <span>Button Inspector</span>
        <em>概略図</em>
      </figcaption>
      <div className="inspector-stage">
        <div className="inspector-panel">
          <div className="inspector-titlebar"><span>▾</span><span className="cube-mark">◇</span><strong>Button</strong><span>?</span><span>⋮</span></div>
          <div className="inspector-row"><span>Interactable</span><span className="checkbox">✓</span></div>
          <div className="inspector-row annotated"><span>Transition</span><span className="field">Sprite Swap <b>⌄</b></span><i>1</i></div>
          <div className="inspector-row annotated"><span>Target Graphic</span><span className="field">▧ Button (Image) <b>◎</b></span><i>2</i></div>
          <div className="inspector-group annotated">
            <div className="group-title">Sprite State</div>
            {spriteRows.map(([label, value]) => (
              <div className="inspector-row nested" key={label}><span>{label}</span><span className="field">▧ {value} <b>◎</b></span></div>
            ))}
            <i>3</i>
          </div>
          <div className="inspector-row"><span>Color Multiplier</span><span className="slider-line"><b /></span><span className="tiny-field">1</span></div>
          <div className="inspector-row"><span>Fade Duration</span><span className="field">0.1</span></div>
          <div className="inspector-row"><span>▸ Navigation</span><span className="field">Automatic <b>⌄</b></span></div>
        </div>
        <ol className="diagram-notes">
          <li><b>1</b><span><strong>Transition</strong>に表示方式を指定</span></li>
          <li><b>2</b><span><strong>Target Graphic</strong>に表示対象を指定</span></li>
          <li><b>3</b><span>各SelectionStateにSpriteを割り当て</span></li>
        </ol>
      </div>
      <p className="figure-note">Unity Editorの画面キャプチャではありません。Inspector項目の関係を示す概略図です。</p>
    </figure>
  )
}
