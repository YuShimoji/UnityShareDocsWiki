# Wiki画像・注釈ガイド

## 原則

1. 仕組みや関係の説明には、HTML/CSS/SVGによる概略図を使用する。
2. 実際の場所や操作が重要なときだけ、自分たちのUnity環境を撮影する。
3. ネット上の画像は、公式ドキュメントを優先する。
4. 再配布条件を確認できない第三者画像は複製せず、ページへのリンクに留める。
5. 概略図と実スクリーンショットを同じ見せ方にしない。

## 注釈ルール

- 一枚につき一つの問いに絞る。
- 番号は3〜5個程度までを目安にする。
- 画像内の説明文を長くせず、本文の番号付き説明へ接続する。
- 色は青緑を通常注釈、黄を注意、赤をエラーに使う。
- 元画像を上書きしない。`original` と `annotated` を分ける。
- トリミング、矢印、強調枠などの加工内容を記録する。

## ファイル例

```text
public/images/button/
├─ button-inspector-unity6-original.png
├─ button-inspector-unity6-annotated.png
└─ button-inspector-unity6.yml
```

## メタデータ例

```yaml
title: Button Inspector - Sprite Swap
kind: annotated-screenshot
unity_version: 6000.x.xf1
package: com.unity.ugui x.x.x
captured_by: team
captured_at: YYYY-MM-DD
source_url: null
edits:
  - crop
  - number callouts 1-3
  - cyan highlight boxes
scope:
  - Transition
  - Target Graphic
  - Sprite State
```

## 公式参照

- [Button](https://docs.unity3d.com/Packages/com.unity.ugui@2.0/manual/script-Button.html)
- [Transition Options](https://docs.unity3d.com/Packages/com.unity.ugui@1.0/manual/script-SelectableTransition.html)
- [Animation Integration](https://docs.unity3d.com/Packages/com.unity.ugui@2.6/manual/UIAnimationIntegration.html)
- [Unity documentation terms of use](https://docs.unity3d.com/Manual/TermsOfUse.html)
