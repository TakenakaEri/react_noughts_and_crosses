import React from 'react';
import { useState } from 'react';

function Square({value, onSquareClick }) {
  // 親から渡されたvalueとonSquareClickを使って、ボタンの表示とクリックイベントを処理
  return (
    // 親から受け取った関数を、クリック時に実行
    <button className="square" onClick={onSquareClick}>
      {/* 親から受け取ったX O null */}
      {value}
    </button>
  );
}

export default function Board() {
  // useStateを使って状態管理

  // 次Xが来るかどうかの真偽値を管理
  const [xIsNext, setXIsNext] = useState(true); 
  // 9 個の要素を持つ配列を作成→最初はnull
  const [squares, setSquares] = useState(Array(9).fill(null));

  // 状態を更新する関数
  function handleClick(i) {
    if (squares[i]) {
      return;
    }
    // squares配列をコピーしてnextSquaresと名前をつける
    const nextSquares = squares.slice();
    if (xIsNext){
      nextSquares[i] = 'X'; // クリックしたときに最初の要素を 'X' に変更
    }else {
      nextSquares[i] = 'O'; 
    }
    // setSquaresを使ってnextSquaresと同じ状態に更新
    setSquares(nextSquares); // 状態を更新
    // Not演算子でtrueとfalseを反転させる
    setXIsNext(!xIsNext); // 次のターンを切り替える
  }

  return (
    <>
      <div className="board-row">
        {/*ここがpropsを渡す部分 */}
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)}/>
        <Square value={squares[2]} onSquareClick={() => handleClick(2)}/>
      </div>

      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)}/>
        <Square value={squares[4]} onSquareClick={() => handleClick(4)}/>
        <Square value={squares[5]} onSquareClick={() => handleClick(5)}/>
      </div>

      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)}/>
        <Square value={squares[7]} onSquareClick={() => handleClick(7)}/>
        <Square value={squares[8]} onSquareClick={() => handleClick(8)}/>
      </div>
    </>
  )
}
