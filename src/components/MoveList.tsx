// src/components/MoveList.tsx
import type { MoveListProps } from '../types';

export default function MoveList({ history, currentMove, jumpTo }: MoveListProps) {

    const moves = history.map((_squares, move) => {
        let description: string;

        if (move === currentMove) {
            // 如果是当前步骤，显示不同的描述（可选：增加样式）
            description = 'You are at move #' + move;
        } else if (move > 0) {
            description = 'Go to move #' + move;
        } else {
            description = 'Go to game start';
        }

        return (
            // **key 必须在列表的顶层元素上**
            <li key={move}>
                {/* 如果是当前步骤，不渲染按钮，或禁用按钮 */}
                {move === currentMove ? (
                    <p>{description}</p>
                ) : (
                    <button onClick={() => jumpTo(move)}>{description}</button>
                )}
            </li>
        );
    });

    return <ol>{moves}</ol>;
}