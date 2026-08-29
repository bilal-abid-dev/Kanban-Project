import React from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { Column } from './Column';
import { useBoard } from '../context/BoardContext';

export function Board() {
  const { boardState, addCard, deleteCard, moveCard, renameColumn } = useBoard();

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (destination.droppableId === source.droppableId && destination.index === source.index) {
      return;
    }

    moveCard(
      draggableId,
      source.droppableId,
      destination.droppableId,
      destination.index
    );
  };

  const handleAddCard = (columnId: string) => (title: string, details: string) => {
    addCard(columnId, title, details);
  };

  const handleDeleteCard = (columnId: string) => (cardId: string) => {
    deleteCard(cardId, columnId);
  };

  const handleRenameColumn = (columnId: string) => (newTitle: string) => {
    renameColumn(columnId, newTitle);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="w-full">
        <h1 className="text-2xl md:text-3xl font-bold text-navy-dark mb-6 md:mb-8">Kanban Board</h1>
        
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 auto-rows-fr gap-4 md:gap-6">
            {boardState.board.columns.map((column) => {
              const columnCards = column.cardIds.map((cardId) => boardState.cards[cardId]);
              
              return (
                <Column
                  key={column.id}
                  column={column}
                  cards={columnCards}
                  onAddCard={handleAddCard(column.id)}
                  onDeleteCard={handleDeleteCard(column.id)}
                  onRenameColumn={handleRenameColumn(column.id)}
                />
              );
            })}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
}