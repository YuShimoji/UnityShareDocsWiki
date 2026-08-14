import { Camera, Check, ExternalLink, Image as ImageIcon, PencilRuler, ShieldCheck } from 'lucide-react'
import { PageFrame, SectionHeading } from '../components/PageFrame'
import type { RouteKey } from '../data/wikiData'

export function ImagePolicy({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  return (
    <PageFrame category="編集方針" title="図版および注釈のガイドライン" summary="図版の種類、出典、対象バージョン、加工内容の記録方法" onNavigate={onNavigate}>
      <section className="lead-section">
        <SectionHeading>図版の種類</SectionHeading>
        <div className="policy-split">
          <div><PencilRuler size={25} /><h3>コードネイティブの概略図</h3><p>仕組み、優先順位、Hierarchyの関係を説明します。テキスト検索、内容の更新、画面幅に応じた再配置に対応できます。</p><strong>図版に「概略図」と明記</strong></div>
          <div><Camera size={25} /><h3>Unity Editorのスクリーンショット</h3><p>Inspector上の位置または操作手順を示します。対象となるUnityおよびPackageのバージョンを固定して撮影します。</p><strong>バージョンと撮影条件を併記</strong></div>
        </div>
      </section>
      <section className="article-section">
        <SectionHeading>実画面の作成手順</SectionHeading>
        <ol className="policy-steps">
          <li><span>1</span><div><strong>対象環境で画面を撮影</strong><p>チームが使用するUnityおよびuGUIのバージョンで、説明に必要な範囲を撮影します。</p></div></li>
          <li><span>2</span><div><strong>原本を保存</strong><p>注釈のないPNGを原本として保存し、注釈版を別ファイルとして作成します。</p></div></li>
          <li><span>3</span><div><strong>注釈範囲を限定</strong><p>1枚につき1つの説明対象とし、番号、短いラベル、本文の番号付き説明を使用します。</p></div></li>
          <li><span>4</span><div><strong>メタデータを記録</strong><p>Unity、Package、OSの各バージョン、撮影日、Source URL、加工内容を記録します。</p></div></li>
        </ol>
      </section>
      <section className="article-section">
        <SectionHeading>外部画像を参照する場合</SectionHeading>
        <div className="citation-guidance">
          <ShieldCheck size={27} />
          <div><h3>公式ドキュメントを優先</h3><p>出典ページへ直接リンクし、引用範囲を説明に必要な部分へ限定します。ライセンスまたは利用規約を確認できない画像はWiki内へ複製せず、リンクによる参照とします。</p><p>第三者が作成した図版は、再配布条件が明示されている場合に限り使用します。機能の概念説明には自作の概略図を使用します。</p></div>
        </div>
        <a className="official-source" href="https://docs.unity3d.com/Manual/TermsOfUse.html" target="_blank" rel="noreferrer"><ImageIcon size={18} />Unity Documentation terms of use<ExternalLink size={15} /></a>
      </section>
      <section className="article-section">
        <SectionHeading>画像メタデータの記録例</SectionHeading>
        <pre className="metadata-template">{`title: Button Inspector - Sprite Swap
kind: screenshot | annotated-screenshot | schematic
unity_version: 6000.x.xf1
package: com.unity.ugui x.x.x
captured_by: <name>
captured_at: YYYY-MM-DD
source_url: <official page or empty for self-captured>
edits: crop, numbers 1-3, highlight boxes
scope: Transition / Target Graphic / Sprite State`}</pre>
        <div className="three-checks"><div><Check size={18} />原本と注釈版を分ける</div><div><Check size={18} />本文と同じ番号を使う</div><div><Check size={18} />古い版を判別できる</div></div>
      </section>
    </PageFrame>
  )
}
