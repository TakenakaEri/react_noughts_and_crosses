## 概要

React 公式チュートリアルの三目並べ（○×ゲーム）を実装した学習プロジェクト

## ファイル構成

```
react_noughts_and_crosses/
 ├── src/
 │ ├── App.js # ゲーム本体
 │ ├── index.js # エントリーポイント
│ └── styles.css # スタイル
 ├── public/
 │ └── index.html
 └── package.json
```

## App.js の実装内容

2つのコンポーネントで構成

### Square コンポーネント（子）

- 3×3 マスのひとつひとつのボタン
- 親から value（X / O / null）と onSquareClick を props
  で受け取って表示

### Board コンポーネント（親）

- useState で 2 つの状態を管理
  - xIsNext … 次が X のターンかどうか（真偽値）
  - squares … 9 マス分の状態配列（初期値はすべて null）
- handleClick(i) … マスをクリックすると X or O を配置し、ターンを交互に切り替える
  - すでに埋まっているマスはクリックしても何もしない（if (squares[i]) return）

## 現在の実装状況

途中段階です。React公式チュートリアルの途中まで実装されており、以下が未実装です。

- 勝者判定（calculateWinner 関数）
- 勝者・次のターンの表示（ステータス表示）
- 手順の履歴・タイムトラベル機能

## 使用技術

- React 19 / Create React App (react-scripts)
