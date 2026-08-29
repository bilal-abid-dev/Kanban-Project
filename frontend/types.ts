export interface Card {
  id: string;
  title: string;
  details: string;
}

export interface Column {
  id: string;
  title: string;
  cardIds: string[];
}

export interface Board {
  columns: Column[];
}

export interface BoardState {
  board: Board;
  cards: Record<string, Card>;
}