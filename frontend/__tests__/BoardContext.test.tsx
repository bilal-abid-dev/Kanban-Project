import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { BoardProvider, useBoard } from '../context/BoardContext';

describe('BoardContext', () => {
  it('provides initial board state', () => {
    const TestComponent = () => {
      const { boardState } = useBoard();
      return (
        <div>
          <div data-testid="column-count">{boardState.board.columns.length}</div>
          <div data-testid="card-count">{Object.keys(boardState.cards).length}</div>
        </div>
      );
    };

    render(
      <BoardProvider>
        <TestComponent />
      </BoardProvider>
    );

    expect(screen.getByTestId('column-count')).toHaveTextContent('5');
    expect(screen.getByTestId('card-count')).toHaveTextContent('10');
  });

  it('adds a card to a column', () => {
    const TestComponent = () => {
      const { boardState, addCard } = useBoard();
      const columnId = boardState.board.columns[0].id;

      const handleAdd = () => {
        addCard(columnId, 'New Card', 'New Details');
      };

      return (
        <div>
          <div data-testid="first-column-cards">
            {boardState.board.columns[0].cardIds.length}
          </div>
          <button onClick={handleAdd}>Add Card</button>
        </div>
      );
    };

    render(
      <BoardProvider>
        <TestComponent />
      </BoardProvider>
    );

    act(() => {
      screen.getByText('Add Card').click();
    });

    expect(screen.getByTestId('first-column-cards')).toHaveTextContent('4');
  });

  it('deletes a card from a column', () => {
    const TestComponent = () => {
      const { boardState, deleteCard } = useBoard();
      const columnId = boardState.board.columns[0].id;
      const cardId = boardState.board.columns[0].cardIds[0];

      const handleDelete = () => {
        deleteCard(cardId, columnId);
      };

      return (
        <div>
          <div data-testid="first-column-cards">
            {boardState.board.columns[0].cardIds.length}
          </div>
          <button onClick={handleDelete}>Delete Card</button>
        </div>
      );
    };

    render(
      <BoardProvider>
        <TestComponent />
      </BoardProvider>
    );

    act(() => {
      screen.getByText('Delete Card').click();
    });

    expect(screen.getByTestId('first-column-cards')).toHaveTextContent('2');
  });

  it('renames a column', () => {
    const TestComponent = () => {
      const { boardState, renameColumn } = useBoard();
      const columnId = boardState.board.columns[0].id;

      const handleRename = () => {
        renameColumn(columnId, 'New Title');
      };

      return (
        <div>
          <div data-testid="first-column-title">
            {boardState.board.columns[0].title}
          </div>
          <button onClick={handleRename}>Rename Column</button>
        </div>
      );
    };

    render(
      <BoardProvider>
        <TestComponent />
      </BoardProvider>
    );

    act(() => {
      screen.getByText('Rename Column').click();
    });

    expect(screen.getByTestId('first-column-title')).toHaveTextContent('New Title');
  });
});