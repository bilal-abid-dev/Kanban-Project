'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { BoardState, Card, Column } from '../types';
import { initialBoardState } from '../data';

interface BoardContextType {
  boardState: BoardState;
  addCard: (columnId: string, title: string, details: string) => void;
  deleteCard: (cardId: string, columnId: string) => void;
  moveCard: (cardId: string, sourceColumnId: string, destinationColumnId: string, destinationIndex: number) => void;
  renameColumn: (columnId: string, newTitle: string) => void;
}

const BoardContext = createContext<BoardContextType | undefined>(undefined);

export function BoardProvider({ children }: { children: ReactNode }) {
  const [boardState, setBoardState] = useState<BoardState>(initialBoardState);

  const addCard = (columnId: string, title: string, details: string) => {
    const newCardId = `card-${Date.now()}`;
    const newCard: Card = { id: newCardId, title, details };

    setBoardState((prev) => ({
      ...prev,
      cards: { ...prev.cards, [newCardId]: newCard },
      board: {
        ...prev.board,
        columns: prev.board.columns.map((col) =>
          col.id === columnId
            ? { ...col, cardIds: [...col.cardIds, newCardId] }
            : col
        ),
      },
    }));
  };

  const deleteCard = (cardId: string, columnId: string) => {
    setBoardState((prev) => {
      const newCards = { ...prev.cards };
      delete newCards[cardId];

      return {
        ...prev,
        cards: newCards,
        board: {
          ...prev.board,
          columns: prev.board.columns.map((col) =>
            col.id === columnId
              ? { ...col, cardIds: col.cardIds.filter((id) => id !== cardId) }
              : col
          ),
        },
      };
    });
  };

  const moveCard = (
    cardId: string,
    sourceColumnId: string,
    destinationColumnId: string,
    destinationIndex: number
  ) => {
    setBoardState((prev) => {
      const sourceColumn = prev.board.columns.find((col) => col.id === sourceColumnId);
      const destinationColumn = prev.board.columns.find((col) => col.id === destinationColumnId);

      if (!sourceColumn || !destinationColumn) return prev;

      const sourceCardIds = [...sourceColumn.cardIds];
      const destCardIds = [...destinationColumn.cardIds];

      const cardIndex = sourceCardIds.indexOf(cardId);
      if (cardIndex === -1) return prev;

      sourceCardIds.splice(cardIndex, 1);
      destCardIds.splice(destinationIndex, 0, cardId);

      return {
        ...prev,
        board: {
          ...prev.board,
          columns: prev.board.columns.map((col) => {
            if (col.id === sourceColumnId) {
              return { ...col, cardIds: sourceCardIds };
            }
            if (col.id === destinationColumnId) {
              return { ...col, cardIds: destCardIds };
            }
            return col;
          }),
        },
      };
    });
  };

  const renameColumn = (columnId: string, newTitle: string) => {
    setBoardState((prev) => ({
      ...prev,
      board: {
        ...prev.board,
        columns: prev.board.columns.map((col) =>
          col.id === columnId ? { ...col, title: newTitle } : col
        ),
      },
    }));
  };

  return (
    <BoardContext.Provider
      value={{ boardState, addCard, deleteCard, moveCard, renameColumn }}
    >
      {children}
    </BoardContext.Provider>
  );
}

export function useBoard() {
  const context = useContext(BoardContext);
  if (context === undefined) {
    throw new Error('useBoard must be used within a BoardProvider');
  }
  return context;
}