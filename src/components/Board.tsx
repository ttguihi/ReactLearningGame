// src/components/Board.tsx
import Square from './Square';
import calculateWinner from '../utils/calculateWinner';
import type { BoardProps } from '../types';

export default function Board({ xIsNext, squares, onPlay }: BoardProps) {

    const winner = calculateWinner(squares);
    let status: string;
    if (winner) {
        status = "Winner: " + winner;
    } else {
        status = "Next player: " + (xIsNext ? "X" : "O");
    }

    function handleClick(i: number) {

        // 如果该格子已被填充或游戏已结束，则不操作
        if (squares[i] || winner) {
            return;
        }

        // 创建一个新的棋盘状态数组
        const nextSquares = squares.slice();

        // 填充当前玩家的标记
        nextSquares[i] = xIsNext ? "X" : "O";

        // 触发父组件（Game）的 onPlay 函数更新历史记录
        onPlay(nextSquares);
    }

    // 渲染函数：生成一行三个 Square 组件
    const renderRow = (startIndex: number) => {
        return (
            <div className="board-row">
                {[0, 1, 2].map(offset => {
                    const i = startIndex + offset;
                    return (
                        <Square
                            key={i} // **使用索引 i 作为 key，因为 Board 内部的 Square 位置是固定的**
                            value={squares[i]}
                            onSquareClick={() => handleClick(i)}
                        />
                    );
                })}
            </div>
        );
    };

    return (
        <>
            <div className="status">{status}</div>
            {/* 使用循环渲染代替硬编码，使 Board 更简洁 */}
            {renderRow(0)}
            {renderRow(3)}
            {renderRow(6)}
        </>
    );
}