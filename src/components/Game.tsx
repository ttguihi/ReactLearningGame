// src/components/Game.tsx
import { useState } from 'react';
import Board from './Board';
import MoveList from './MoveList';
import type { SquareValue } from '../types';

export default function Game() {
    // 明确 history 的类型：包含 9 个 SquareValue 的数组的数组
    const [history, setHistory] = useState<SquareValue[][]>([Array(9).fill(null)]);
    const [currentMove, setCurrentMove] = useState<number>(0);

    const xIsNext = currentMove % 2 === 0;
    const currentSquares = history[currentMove]; // 获取当前步骤的棋盘状态

    /**
     * 当 Board 完成一次落子后调用，更新历史记录。
     * @param nextSquares 新的棋盘状态数组。
     */
    function handlePlay(nextSquares: SquareValue[]) {
        // 1. 截断历史记录：如果用户回溯后重新落子，则丢弃未来的历史记录
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];

        // 2. 更新历史记录和当前步骤索引
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
    }

    /**
     * 历史记录导航函数。
     * @param nextMove 目标历史步骤的索引。
     */
    function jumpTo(nextMove: number) {
        setCurrentMove(nextMove);
    }

    return (
        <div className="game">
            <div className="game-board">
                <Board
                    xIsNext={xIsNext}
                    squares={currentSquares}
                    onPlay={handlePlay}
                />
            </div>
            <div className="game-info">
                {/* 将历史记录列表的渲染逻辑完全交给 MoveList 组件 */}
                <MoveList
                    history={history}
                    currentMove={currentMove}
                    jumpTo={jumpTo}
                />
            </div>
        </div>
    );
}

// 导出 Game 组件，通常会在 index.tsx 或 App.tsx 中使用
// export default Game; // 如果您是 CRA 或 Vite 项目，请使用此行