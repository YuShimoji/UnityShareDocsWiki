import { useMemo, useState } from 'react'

type Flags = { interactable: boolean; pressed: boolean; selected: boolean; hovered: boolean }
type StateName = 'Disabled' | 'Pressed' | 'Selected' | 'Highlighted' | 'Normal'

const states: StateName[] = ['Disabled', 'Pressed', 'Selected', 'Highlighted', 'Normal']

function resolveState(flags: Flags): StateName {
  if (!flags.interactable) return 'Disabled'
  if (flags.pressed) return 'Pressed'
  if (flags.selected) return 'Selected'
  if (flags.hovered) return 'Highlighted'
  return 'Normal'
}

export function StatePriority() {
  return (
    <div className="priority-flow" aria-label="状態の優先順位。Disabled、Pressed、Selected、Highlighted、Normalの順">
      {states.map((state, index) => (
        <div className="priority-step" key={state}>
          <span>{index + 1}</span>
          <strong>{state}</strong>
          {index < states.length - 1 && <b aria-hidden="true">›</b>}
        </div>
      ))}
    </div>
  )
}

export function StateSimulator() {
  const [flags, setFlags] = useState<Flags>({ interactable: true, pressed: false, selected: true, hovered: true })
  const result = useMemo(() => resolveState(flags), [flags])
  const toggle = (key: keyof Flags) => setFlags((current) => ({ ...current, [key]: !current[key] }))

  return (
    <section className="simulator" aria-labelledby="simulator-heading">
      <div>
        <h3 id="simulator-heading">SelectionStateの評価</h3>
        <p>複数の入力条件が成立している場合も、Buttonは1つのSelectionStateを表示します。</p>
      </div>
      <div className="flag-controls">
        {([
          ['interactable', '操作可能'],
          ['hovered', 'ポインター範囲内'],
          ['pressed', 'ポインター押下中'],
          ['selected', 'EventSystemで選択中'],
        ] as const).map(([key, label]) => (
          <label key={key}>
            <input type="checkbox" checked={flags[key]} onChange={() => toggle(key)} />
            <span>{label}</span>
          </label>
        ))}
      </div>
      <div className={`resolved-state state-${result.toLowerCase()}`} aria-live="polite">
        <small>評価結果</small>
        <strong>{result}</strong>
      </div>
    </section>
  )
}
