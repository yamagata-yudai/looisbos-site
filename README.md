# Looisbos 公式ウェブサイト

**Looisbos** のオフィシャルサイトです。Windows XP風のレトロなデザインで、HTML / CSS / Vanilla JavaScript のみで構築されています。

---

## 目次

1. [ファイル構成](#ファイル構成)
2. [ローカルでの起動方法](#ローカルでの起動方法)
3. [各セクションの編集方法](#各セクションの編集方法)
   - [告知（ニュース帯・付箋・通知）](#告知ニュース帯付箋通知)
   - [ニュース（最新情報）](#ニュース最新情報)
   - [ディスコグラフィ（音源リスト）](#ディスコグラフィ音源リスト)
   - [バイオグラフィ（メンバー紹介）](#バイオグラフィメンバー紹介)
   - [コンタクト（問い合わせ先）](#コンタクト問い合わせ先)
   - [起動アニメーション（BIOSテキスト）](#起動アニメーションbiosテキスト)
4. [チケット取り置きフォーム](#チケット取り置きフォーム)
5. [デザインのカスタマイズ](#デザインのカスタマイズ)
6. [GitHubへのデプロイ方法](#githubへのデプロイ方法)

---

## ファイル構成

```
ポートレートサイト/
├─ index.html                  # メインページ（全セクションが入っている）
├─ assets/
│   ├─ css/
│   │   └─ style.css           # デザイン全般のスタイル
│   ├─ js/
│   │   ├─ script.js           # インタラクション（ドラッグ、リンク等）
│   │   └─ screensaver.js      # スクリーンセーバーのアニメーション
│   └─ images/
│       ├─ logo.png            # バンドロゴ
│       ├─ artist.jpg          # ヒーロー画像
│       ├─ ScienceChildren.jpg # Science Children のジャケ写
│       ├─ rooms.jpg           # rooms のジャケ写
│       ├─ vase.jpeg           # vase のジャケ写
│       ├─ chairs.jpg          # chairs のジャケ写
│       └─ flyer_0329.jpg      # ライブフライヤー
└─ README.md
```

> **編集する主なファイルは `index.html` だけです。**

---

## ローカルでの起動方法

ターミナルで以下を実行：

```bash
# サイトのフォルダに移動
cd ~/Desktop/ポートレートサイト

# ローカルサーバーを起動
python3 -m http.server 8000
```

ブラウザで [http://localhost:8000](http://localhost:8000) を開くと確認できます。

> `Ctrl + C` でサーバーを停止できます。

---

## 各セクションの編集方法

`index.html` をテキストエディタ（VSCode など）で開いて編集します。

---

### 告知（ニュース帯・付箋・通知）

**場所：** `assets/js/announce.js` のいちばん上のブロックだけ

画面上部のニュース帯、PCの黄色い付箋、スマホの「新着メール」通知、PC右下の通知、
案内係ルイビーの告知セリフ、マイ コンピュータの「live_schedule」「チケット取り置き」の小さい説明文は、
すべてこのファイルから表示されます。`index.html` 側を直す必要はありません。

`link` には次のどれかを書きます。

| 書き方 | 開くもの |
|---|---|
| `'#live'` `'#disco'` `'#news'` など | その窓 |
| `'#news-20261216'` | そのニュース記事（記事の `id`） |
| `'#disco-groceries'` | その作品（下の「作品ごとのリンク」） |
| `'https://…'` | 外部のページ（新しいタブで開く） |

次のライブが決まったら `countdownTo: '2027-03-01T19:00:00+09:00'` のように開演日時を書き、
live_schedule のカードに `<p class="live-countdown" id="live-countdown"></p>` を置くと
「開催まであと ○ 日」が出ます。

マイ コンピュータの news.txt の「○ 件 ・ 日付」と、live_schedule の「PAST (○)」は自動で数えます。

スマホのトップ画面にフライヤーの窓を出すときは `phoneFlyer` に画像と取り置きページを書きます。
出さないときは `phoneFlyer: null` にします。フライヤー画像は `assets/images/` に、
横 1000px 前後・300KB 以下を目安に置いてください。

#### 新しいライブが決まったときの流れ

1. `index.html` の live_schedule の UPCOMING にカードを足す（下の「ニュース」と同じ要領）
2. `index.html` のニュースに記事を足す
3. 取り置きをするなら `toritori.html` の `EVENTS` に足す（[チケット取り置きフォーム](#チケット取り置きフォーム)）
4. `assets/js/announce.js` の告知を書き換える

終わったら、UPCOMING のカードを PAST に移して `is-past` を付け、`announce.js` を書き換えます。

---

### ニュース（最新情報）

**場所：** `index.html` の `<!-- News Window -->` から始まるブロック（約220行目付近）

```html
<!-- ↓ ここから1件のニュース -->
<article class="news-item">
    <span class="news-date">2026.03.29 (Sun)</span>       <!-- 日付 -->
    <h3 class="news-title">ライブタイトル</h3>             <!-- タイトル -->
    <p class="news-excerpt">
        open:15:00 / start:15:30<br>                       <!-- 時間 -->
        adv:¥3800 / door:¥4300<br><br>                    <!-- 料金 -->

        [ACT]<br>
        Looisbos<br>                                       <!-- 出演者 -->

        <img src="assets/images/flyer_xxxx.jpg"            <!-- フライヤー画像 -->
            style="max-width: 50%;">

        <a href="チケットURL" target="_blank">             <!-- チケットリンク -->
            Ticket Reservation
        </a>
    </p>
</article>
<!-- ↑ ここまで -->
```

**ニュースを追加する場合：** `<article class="news-item">` ～ `</article>` のブロックごとコピーして、日付・タイトル・内容を書き換えます。

**フライヤー画像を変更する場合：** `assets/images/` フォルダに画像ファイルを入れて、`src="assets/images/ファイル名.jpg"` の部分を書き換えます。

---

### ディスコグラフィ（音源リスト）

**場所：** `index.html` の `<!-- Discography Window (Winamp Style) -->` から始まるブロック（約92行目付近）

音源1件分のブロックはこうなっています：

```html
<!-- Release: タイトル -->
<div class="disco-item" style="display: flex; gap: 15px; ...">
    <img src="assets/images/ジャケ写.jpg" alt="タイトル"
        style="width: 100px; height: 100px;">     <!-- ジャケット画像 -->
    <div>
        <h3>タイトル</h3>                          <!-- 音源タイトル -->
        <p>EP / 2024.01.01</p>                    <!-- 種別 & リリース日 -->
        <ul>
            <li>1. 曲名</li>                       <!-- 収録曲 -->
            <li>2. 曲名</li>
        </ul>
        <a href="https://friendship.lnk.to/xxxx" target="_blank"
            style="...">🎵 Listen on Streaming</a> <!-- 配信リンク -->
    </div>
</div>
```

#### 配信リンクの変更

| ボタンテキスト | URL例 |
|---|---|
| Listen on Streaming | `https://friendship.lnk.to/xxxx` (複数サービス対応) |
| Listen on Spotify | `https://open.spotify.com/album/xxxx` |

`href="..."` の部分を書き換えるだけでOKです。

#### 作品ごとのリンク

各作品は `https://looisbos.com/#disco-groceries` のようなURLで直接開けます。
作品の「リンクをコピー」ボタンでも同じURLがコピーできます。
新しい作品を足すときは、`disco-detail` と `disco-row` の両方に同じ `data-slug`（英小文字・数字・ハイフン）を付けてください。
SNSに貼ったときのプレビュー画像は、作品ごとではなくサイト共通の画像になります。

#### 新しい音源を追加する場合

既存の `<div class="disco-item">` ブロックをコピーして一番上に貼り付け、内容を書き換えます。ジャケット画像は `assets/images/` フォルダに入れてください。

---

### バイオグラフィ（メンバー紹介）

**場所：** `<!-- Biography Window -->` から始まるブロック（約257行目付近）

```html
<!-- バンド紹介文 -->
<div class="bio-text">
    <strong>Looisbos</strong><br><br>
    英語の紹介文...<br>
    日本語の紹介文...
</div>

<!-- メンバー1人分 -->
<div class="member">
    <div class="member-inst" aria-hidden="true">                                  <!-- 楽器の絵（楽器 → マイクの順） -->
        <svg class="inst inst-kit" viewBox="0 0 36 28"><use href="#i-kit"/></svg>
        <span class="inst-plus">+</span>
        <svg class="inst inst-mic" viewBox="0 0 24 24"><use href="#i-mic"/></svg>
    </div>
    <h3 class="member-name">Gatta</h3>                                             <!-- 名前 -->
    <p class="member-role">Drums & Vocal<span class="member-role-ja">ドラム＆ボーカル</span></p> <!-- 担当（英語＋日本語） -->
</div>
```

楽器の絵は index.html 先頭の `<symbol>` を使う。ドラム `i-kit`（class `inst-kit`, viewBox 0 0 36 28）、ギター `i-egtr`（`inst-gtr`, 0 0 20 38）、ベース `i-bass`（`inst-bass`, 0 0 20 43）、マイク `i-mic`（`inst-mic`, 0 0 24 24）。兼任は楽器を先、マイクを後に並べる。

---

### コンタクト（問い合わせ先）

**場所：** `<!-- Contact Window -->` から始まるブロック（約318行目付近）

```html
<!-- 送信先メールアドレスの変更 -->
<div style="...">
    rooibossanova@gmail.com    ← ここに表示されるアドレス
</div>
```

また、同じファイルの `<script>` タグ内にある `sendMail` 関数でも変更が必要です：

```javascript
const mailtoLink = 'mailto:rooibossanova@gmail.com?...'
//                          ↑ ここも同じアドレスに変更
```

> **Send(S) ボタンを押すと：** 件名・本文が自動でセットされた状態でメールアプリが起動します。

---

### 起動アニメーション（BIOSテキスト）

**場所：** `<!-- BIOS/Startup Sequence Overlay -->` から始まるブロック（約19行目）

```html
<!-- BIOSっぽいテキスト -->
<div id="bios-screen" class="bios-screen">
    <p>Antigravity BIOS V4.0...</p>          <!-- テキストを自由に変更OK -->
    <p>Copyright (C) 2026, Looisbos Corporation</p>
    <p>Main Processor : Looisbos 526MHz</p>
    ...
</div>

<!-- XPっぽいローディング画面 -->
<p>Copyright © Looisbos Tea Room Records, Inc. All rights reserved.</p>
```

テキストはすべて自由に変更できます。

---

## チケット取り置きフォーム

`toritori.html` が取り置き受付ページです。1枚のページで複数の公演に対応していて、
公演ごとのURLは `toritori.html?event=＜イベントID＞` になります。

送信された内容は Google スプレッドシート **「Looisbos チケット取り置き管理」** に
イベントIDごとのタブが自動で作られて記録され、予約者と主催者の両方にメールが届きます。

### 新しい公演の受付を始める

`toritori.html` の `EVENTS` に、いちばん上へ1件足すだけです。

```js
const EVENTS = {
  'himitsu-0823': {                                  // ← イベントID（タブ名になる）
    name: '"Groceries" release tour in HIMITSU',     // 公演名
    date: '2026.08.23（日）',                         // 日付
    venue: '福岡 HIMITSU',                            // 会場
    access: '',                                      // 住所・アクセス（HTML可・省略可）
    time: 'OPEN 18:30 &nbsp;/&nbsp; START 19:00',
    charge: '¥2,500（+1D ¥600）',
    open: true,                                      // 受付中なら true
  },
  // …過去の公演が下に続く
};
```

- **イベントID** は英小文字・数字・ハイフンのみ（例: `himitsu-0823`）。スプレッドシートのタブ名になります。
- 告知に載せるURLは `https://looisbos.com/toritori.html?event=himitsu-0823`
- `?event=` を付けずに開くと、`open: true` の公演のうちいちばん上のものが表示されます。

#### 券種（必要な公演だけ）

前売とペア割のように券種を選ばせたいときは `types` を足します。

```js
types: [
  { label: '前売', charge: 'adv ¥2,800（+1D）', step: 1 },
  { label: 'バレンタイン・ペア割', charge: '2名で adv ¥5,000（+各1D）', step: 2, idSuffix: '-pair' },
],
```

- `step: 2` の券種は2枚ずつ増減し、「（1組）」と表示されます。
- `idSuffix` を付けた券種は、スプレッドシートで別タブ（例: `livehaus-0214-pair`）に記録されます。
- 通知メールと確認メールの公演名に「（バレンタイン・ペア割）」のように券種が付きます。Apps Script の更新は不要です。

#### フライヤー（任意）

`flyer: 'assets/images/flyer_0214.jpg',` を足すと、取り置きページのいちばん上にフライヤーが出ます。
タップすると画像だけを大きく開けます。

### 受付を終了する

その公演の `open` を `false` に変えるだけ。ページは「受付は終了しました」の表示になり、
過去に配ったURLを踏んでも新しい取り置きは入りません。設定自体は消さずに残しておいてください
（記録が残り、過去のリンクも正しく終了表示になります）。

### 仕組みを直すとき

| ファイル | 役割 |
|---|---|
| `toritori.html` | 受付ページ。公演情報と見た目 |
| `gas_code.gs` | Google Apps Script。シート記録とメール送信 |

`gas_code.gs` を書き換えたときだけ、Apps Script側で再デプロイが必要です
（公演を追加するだけなら再デプロイ不要）。

再デプロイは、Apps Script で [デプロイ] → [デプロイを管理] → 鉛筆アイコン →
バージョン「新バージョン」→ [デプロイ] の順に行うと、URLが変わらないので
`toritori.html` の `SCRIPT_URL` を差し替える必要はありません。

### SNSでリンクを共有したときの表示について

X などにURLを貼ったときのカード（OGP）は、**公演名ではなく共通の内容**が出ます。
SNSのクローラーはJavaScriptを実行しないため、`?event=` で切り替わる公演情報を
読み取れないからです。公演ごとにOGPを書き換えると、次の公演のときに古い情報が
残ってしまうので、あえて公演に依存しない内容にしています。

告知ツイートでフライヤー画像を添付する場合は、画像の方が優先して表示されるため
この制約は問題になりません。

---

## デザインのカスタマイズ

`assets/css/style.css` を編集します。

| 変更したいもの | 探すキーワード |
|---|---|
| 背景画像 | `background-image` |
| ウィンドウの色 | `.window` |
| タスクバーの色 | `.header` |
| フォント | `font-family` |
| ボタンの色 | `.btn-submit` |

---

## GitHubへのデプロイ方法

変更をGitHubに反映させるには、ターミナルで以下を実行：

```bash
cd ~/Desktop/ポートレートサイト

# 変更の確認
git status

# 全ファイルをステージング
git add -A

# コミット（変更内容のメモ）
git commit -m "変更内容の説明"

# GitHubに反映
git push origin main
```

GitHubにプッシュすると、数分以内に [https://looisbos.com](https://looisbos.com) に自動で反映されます。

---

> 何か分からないことがあれば気軽に聞いてね 🍵
