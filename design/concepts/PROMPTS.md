# Image Gen concept prompts

Built-in Image Gen was used for both concept images.

## Desktop

```text
Use case: ui-mockup
Asset type: desktop product UI design specification for a Japanese Unity development wiki
Primary request: Create a complete, polished desktop screen for a practical reference wiki that helps designers, planners, and programmers find Unity implementation guidance from the problem they are seeing. This is a real knowledge tool, not a marketing landing page.
Purpose and audience: production teams with mixed Unity experience; reduce cognitive load and avoid a lecturing tone.
Exact visible content: "Unity実装ガイド", "困っていることを検索", "ボタンの画像切替", "状態を分けると、誰が何を持つかが見える", "まず症状から", "UI・画面", "入力・ボタン", "動き・演出", "物理・空間", "音・データ", "チーム設計", "まず結論", "状態の優先順位", "どこからScript？", "Disabled", "Pressed", "Selected", "Highlighted", "Normal", "Selected はゲーム上の選択済みではなく、EventSystemのフォーカス".
Structure: 1440x1000 desktop app screen; quiet dark-charcoal 260px sidebar; true-white reading canvas; breadcrumb, title, summary, state-priority diagram; annotated Unity Button Inspector-style schematic; concise transition comparison; slim source rail; preview of the next section.
Visual system: restrained Unity-Editor-inspired charcoal chrome; cyan-teal accent; amber only for warnings; deep ink text; excellent Japanese typography; open editorial layout with rules and bands; no decorative gradients.
Implementation constraints: code-native UI text and controls; practical React/Vite architecture; accessible and responsive; no raster UI dependency.
Avoid: header-only crop, marketing hero, fake metrics, excessive cards, nested rounded panels, bento grid, decorative blobs, glow, neon, generic charts, tiny text, lecturing tone.
```

## Mobile

```text
Use case: ui-mockup
Asset type: mobile responsive product UI design specification for the same Japanese Unity development wiki
Primary request: Create the complete 390x844 mobile screen for "Unity実装ガイド", preserving the desktop concept's charcoal chrome, true-white editorial reading canvas, cyan-teal accent, amber warnings, deep ink text, precise Japanese typography, and open layout.
Exact visible content: "Unity実装ガイド", "検索", "入力・ボタン", "ボタンの画像切替", "状態を分けると、誰が何を持つかが見える", "まず結論", "Disabled", "Pressed", "Selected", "Highlighted", "Normal", "Selected はゲーム上の選択済みではなく、EventSystemのフォーカス", "優先順位", "選び方", "Scriptの境界".
Structure: compact charcoal top app bar; no persistent sidebar; white reading canvas; breadcrumb, title, summary; narrow-screen state sequence; warning band; anchored section navigation; annotated Button Inspector schematic; transition comparison preview.
Implementation constraints: code-native app text and controls; practical responsive React/CSS; no raster UI dependency.
Avoid: clipped content, tiny labels, card stack overload, marketing hero, gradients, decorative pills, bento grids, neon, glow, fake metrics, extra claims.
```
