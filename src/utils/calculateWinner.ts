// src/utils/calculateWinner.ts
import type { SquareValue } from '../types';

/**
 * 检查当前棋盘状态是否有赢家。
 * @param squares 当前 9 个方块的值数组。
 * @returns 赢家 ('X' 或 'O')，或 null。
 */
export default function calculateWinner(squares: SquareValue[]): SquareValue {
    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    return null;
}