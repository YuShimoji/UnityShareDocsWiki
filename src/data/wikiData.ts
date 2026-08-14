import type { LucideIcon } from 'lucide-react'
import {
  AudioWaveform,
  Boxes,
  Box,
  CircleHelp,
  Component,
  Image,
  Layers3,
  MousePointer2,
  Sparkles,
  Users,
} from 'lucide-react'

export type RouteKey =
  | 'buttons'
  | 'symptoms'
  | 'grouping'
  | 'growth'
  | 'components'
  | 'assets'
  | 'scripts'
  | 'team'
  | 'image-policy'

export type NavItem = {
  label: string
  route: RouteKey
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { label: '要件別リファレンス', route: 'symptoms', icon: CircleHelp },
  { label: 'UI・レイアウト', route: 'grouping', icon: Image },
  { label: '入力・選択', route: 'buttons', icon: MousePointer2 },
  { label: 'アニメーション', route: 'growth', icon: Sparkles },
  { label: '物理・描画', route: 'components', icon: Box },
  { label: '音声・データ', route: 'assets', icon: AudioWaveform },
  { label: '設計ガイド', route: 'team', icon: Users },
]

export const routeTitles: Record<RouteKey, string> = {
  buttons: 'ボタンの画像切替',
  symptoms: '要件別リファレンス',
  grouping: 'オブジェクトの構成単位',
  growth: '要件の拡張と実装範囲',
  components: '主要コンポーネント一覧',
  assets: '素材仕様の差異への対応',
  scripts: 'スクリプト実装の適用範囲',
  team: '実装前に定義する設計項目',
  'image-policy': '図版および注釈のガイドライン',
}

export type Symptom = {
  category: '画面・UI' | '入力・ボタン' | '動き・演出' | '物理・空間' | '音・データ'
  wish: string
  first: string
  setting: string
  boundary: string
  route: RouteKey
}

export const symptoms: Symptom[] = [
  { category: '画面・UI', wish: '画像を表示する', first: 'Image', setting: '固定表示、色、透明度', boundary: '状態またはデータによる画像の変更', route: 'components' },
  { category: '画面・UI', wish: '画面サイズに応じてUIを配置する', first: 'RectTransform / CanvasScaler', setting: 'アンカー、基準解像度', boundary: 'Safe Area、特殊なアスペクト比への対応', route: 'grouping' },
  { category: '画面・UI', wish: '要素を一列または格子状に配置する', first: 'Layout Group', setting: '同程度のサイズを持つ要素の自動配置', boundary: '可変サイズ、大量の項目', route: 'components' },
  { category: '画面・UI', wish: '一覧をスクロール表示する', first: 'Scroll Rect', setting: '少数から中程度の固定項目', boundary: '項目の再利用、遅延読み込み', route: 'growth' },
  { category: '画面・UI', wish: '画面の表示を切り替える', first: 'SetActive / Canvas Group', setting: '単一画面の表示と非表示', boundary: '履歴、入力遮断、遷移の中断', route: 'scripts' },
  { category: '入力・ボタン', wish: 'クリック時に処理を実行する', first: 'Button', setting: 'On Click、標準のTransition', boundary: '実行条件、連続入力の防止、非同期処理', route: 'buttons' },
  { category: '入力・ボタン', wish: '選択状態を保持する', first: 'Toggle / カスタム状態', setting: '単純な二値選択', boundary: '装備中、購入済み、現在のタブ', route: 'buttons' },
  { category: '入力・ボタン', wish: 'ポインターの進入時に表示を変更する', first: 'Button Transition', setting: 'Color Tint、Sprite Swap', boundary: 'Locked、Loadingなどとの組み合わせ', route: 'buttons' },
  { category: '入力・ボタン', wish: '3Dオブジェクトへのクリックを検出する', first: 'Collider + Raycast', setting: '単純なクリックの検出', boundary: '入力方式、判定の優先順位、遮蔽', route: 'scripts' },
  { category: '動き・演出', wish: '表示時にアニメーションを再生する', first: 'Animator', setting: '固定された開始・終了アニメーション', boundary: '中断、逆再生、状態の競合', route: 'growth' },
  { category: '動き・演出', wish: '複数の対象を時系列で制御する', first: 'Timeline', setting: '固定シーケンス', boundary: '条件分岐、途中からの再開', route: 'scripts' },
  { category: '動き・演出', wish: 'パーティクルを再生する', first: 'Particle System', setting: '外観、再生、停止', boundary: 'プール、追従、条件別の生成', route: 'growth' },
  { category: '物理・空間', wish: '衝突判定を追加する', first: 'Collider / Collider 2D', setting: '静的な衝突とTrigger', boundary: '条件付き反応、ダメージ、所有者の判定', route: 'components' },
  { category: '物理・空間', wish: '物理演算でオブジェクトを動かす', first: 'Rigidbody / Rigidbody 2D', setting: '力、重力、衝突', boundary: '操作特性、補正、同期', route: 'components' },
  { category: '物理・空間', wish: '3Dモデルを表示する', first: 'Mesh Renderer', setting: 'マテリアル、メッシュ、ボーン', boundary: '装備の差し替え、LOD、状態別マテリアル', route: 'components' },
  { category: '音・データ', wish: 'オーディオクリップを再生する', first: 'Audio Source', setting: 'One Shot、Loop、音量', boundary: '優先順位、同時再生数、プール', route: 'components' },
  { category: '音・データ', wish: '複数のプレハブで設定を共有する', first: 'ScriptableObject', setting: '色、速度、音声、定義データ', boundary: 'ランタイム状態、セーブデータ', route: 'team' },
  { category: '音・データ', wish: 'シーンを切り替える', first: 'SceneManager', setting: '単純なLoad / Unload', boundary: '非同期処理、進捗、失敗、複数シーン', route: 'scripts' },
]

export const groupingRows = [
  ['移動・回転・拡縮の共有', 'Transformの親子', '座標変換'],
  ['表示・非表示・透明度の共有', '親GameObject / CanvasGroup', '可視性'],
  ['子要素の自動配置', 'Layout Group', '配置計算'],
  ['物理挙動の共有', 'Rigidbody Root + Collider群', '物理挙動'],
  ['生成・破棄の共有', 'Prefab', 'ライフサイクル'],
  ['同一構造の差し替え', 'Prefab Variant / Slot', 'バリエーション'],
  ['設定データの共有', 'ScriptableObject / Profile', '定義データ'],
  ['ロード・アンロードの共有', 'Scene / Addressable Group', 'ロード単位'],
] as const

export const growthStages = [
  { level: 'L0', title: '表示', example: '画像、文字、モデル', place: 'Import Settings / Inspector', adds: '寸法、位置、表示設定' },
  { level: 'L1', title: '入力', example: 'クリック、選択、衝突', place: 'ビルトインコンポーネント', adds: 'イベント、判定領域' },
  { level: 'L2', title: '局所状態', example: 'Hover、開閉、ON/OFF', place: 'Prefab / Animator', adds: '状態、遷移、優先順位' },
  { level: 'L3', title: 'アプリケーション状態', example: 'Locked、Owned、装備中', place: '共通または機能スクリプト', adds: '判定元、データ連携' },
  { level: 'L4', title: '非同期処理', example: 'Loading、Error、保存', place: '機能ロジック', adds: '待機、キャンセル、復帰' },
  { level: 'L5', title: '運用規模', example: '大量リスト、プール、動的ロード', place: '共通基盤または機能', adds: 'ライフサイクル、性能、監視' },
]

export type ComponentRow = {
  group: '構造' | '表示' | '配置' | '入力' | '演出' | '接続'
  name: string
  use: string
  boundary: string
}

export const componentRows: ComponentRow[] = [
  { group: '構造', name: 'Transform', use: '親子・位置・回転・Scale', boundary: '親の変更が子へ伝播する' },
  { group: '構造', name: 'RectTransform', use: 'UIのAnchor・位置・サイズ', boundary: 'Layoutと手動値による競合' },
  { group: '構造', name: 'Prefab', use: '構造とコンポーネントの再利用', boundary: 'Overrideの増加による共通構造の不一致' },
  { group: '構造', name: 'ScriptableObject', use: '共有する定義データ', boundary: '実行中の状態・セーブ値とは分ける' },
  { group: '表示', name: 'Image', use: 'uGUIのSprite表示', boundary: '状態変化はButton / Presenterへ' },
  { group: '表示', name: 'TMP_Text', use: 'UI・3D文字', boundary: '可変文・LocalizationはData連携へ' },
  { group: '表示', name: 'CanvasGroup', use: 'UI群のAlpha・入力可否', boundary: '画面遷移・優先順位はPresenterへ' },
  { group: '配置', name: 'LayoutGroup', use: '横・縦・格子の自動整列', boundary: '子の寸法所有者を揃える' },
  { group: '配置', name: 'ScrollRect', use: '一覧のスクロール', boundary: '大量項目はPool / Virtualizationへ' },
  { group: '入力', name: 'Button', use: 'Clickと入力状態', boundary: '製品状態・非同期・複合表示' },
  { group: '入力', name: 'Toggle', use: 'ON/OFFの保持', boundary: '保存・複雑な意味状態' },
  { group: '入力', name: 'EventSystem', use: 'UI入力の中心', boundary: 'Scene内に複数置かない' },
  { group: '演出', name: 'Animator', use: '状態別Animation', boundary: 'ゲーム上の真偽は外から渡す' },
  { group: '演出', name: 'Timeline', use: '固定の時系列演出', boundary: '分岐・中断・復帰はLogicへ' },
  { group: '演出', name: 'AudioSource', use: '音の再生', boundary: '全体管理はAudio Systemへ' },
  { group: '接続', name: 'Presenter / View', use: '状態から表示への変換', boundary: '機能ロジックとの責務分離' },
  { group: '接続', name: 'Pool', use: 'Objectの再利用', boundary: 'Reset契約が必要' },
  { group: '接続', name: 'Addressables', use: 'Assetの動的Load', boundary: '解放・失敗・依存関係' },
]

export const commonParts = [
  ['VisualStatePresenter', 'Normal / Selected / Locked / Busyを表示へ反映', '現在のViewState'],
  ['InteractionGate', '条件中の入力遮断・連打防止', '操作可能か・処理中か'],
  ['Screen / Modal View', '開閉・Fade・入力遮断', 'Open / Close要求'],
  ['BindableItemView<T>', '一件のデータをCardへ表示', '表示データ'],
  ['AssetSlot', 'Icon・Art・Effectの差替え位置を固定', 'Asset参照'],
  ['PrefabValidator', '必須Slot・参照・Hierarchy契約を検査', 'Prefab Contract'],
] as const

export const searchExtras = [
  { wish: 'オブジェクトの構成単位', first: 'Transform / Prefab / Scene', route: 'grouping' as const, icon: Layers3 },
  { wish: 'スクリプトが必要になる条件', first: '条件、時間、外部データ', route: 'scripts' as const, icon: Component },
  { wish: '素材仕様が要件と一致しない', first: 'Import Settings / Adapter / 再制作', route: 'assets' as const, icon: Boxes },
]
