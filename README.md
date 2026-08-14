# Unity実装ガイド

制作チーム向けのUnity実装リファレンスです。提供された会話ログと設計資料をもとに、要件、標準機能の適用範囲、追加実装が必要となる条件を整理しています。元資料は公開リポジトリには含めていません。

## 公開版

[Unity実装ガイドを開く](https://yushimoji.github.io/UnityShareDocsWiki/)

リポジトリ直下または`dist`内の`index.html`は、ファイルとして直接開かず、上記の公開版または開発サーバーから表示してください。

## 起動

```powershell
npm install
npm run dev
```

起動後、`http://127.0.0.1:5173/UnityShareDocsWiki/`を開きます。

## 確認

```powershell
npm run lint
npm run build
```

## 情報設計

- 実装要件から関連するコンポーネントを参照できる構成
- 標準設定の適用範囲と、追加実装が必要となる条件を併記する
- 概念、コンポーネント、Prefab、スクリプトを実装要件ごとに関連付ける
- 状態、ライフサイクル、表示、現在値の管理責任を明示する

## 図版

本文のInspector図は、Unity Editorの画面キャプチャではなく、コードで構成した概略図です。実画面を追加する場合は、Wiki内の「図版および注釈のガイドライン」に従い、Unity、Packageの各バージョン、撮影日、出典、加工内容を記録します。

## コンセプト

- `design/concepts/wiki-desktop.png`
- `design/concepts/wiki-mobile.png`

この2枚は実装前の視覚仕様です。アプリのUIとして直接配信はしていません。
