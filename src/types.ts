// 标记：棋盘上的值只能是 'X', 'O', 或 null
export type SquareValue = 'X' | 'O' | null;

// Square 组件的 Props
export interface SquareProps {
    value: SquareValue;
    onSquareClick: () => void;
}

// Board 组件的 Props
export interface BoardProps {
    xIsNext: boolean;
    squares: SquareValue[];
    onPlay: (squares: SquareValue[]) => void;
}

// MoveList 组件的 Props (新增)
export interface MoveListProps {
    history: SquareValue[][];
    currentMove: number;
    jumpTo: (nextMove: number) => void;
}