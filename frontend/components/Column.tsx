import React, { useState } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { Card } from './Card';
import { AddCard } from './AddCard';
import { Column as ColumnType, Card as CardType } from '../types';

interface ColumnProps {
  column: ColumnType;
  cards: CardType[];
  onAddCard: (title: string, details: string) => void;
  onDeleteCard: (cardId: string) => void;
  onRenameColumn: (newTitle: string) => void;
}

export function Column({ column, cards, onAddCard, onDeleteCard, onRenameColumn }: ColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);

  const handleRenameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editTitle.trim()) {
      onRenameColumn(editTitle.trim());
      setIsEditing(false);
    }
  };

  const handleRenameCancel = () => {
    setEditTitle(column.title);
    setIsEditing(false);
  };

  return (
    <div className="bg-gray-100 rounded-lg p-3 md:p-4 flex flex-col h-full min-h-[400px]">
      <div className="mb-3 md:mb-4">
        {isEditing ? (
          <form onSubmit={handleRenameSubmit} className="flex gap-2">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="flex-1 p-2 border border-gray-300 rounded text-sm font-semibold text-navy-dark focus:outline-none focus:border-primary-blue"
              autoFocus
            />
            <button
              type="submit"
              className="text-primary-blue hover:text-secondary-purple transition-colors p-1"
              aria-label="Save"
            >
              ✓
            </button>
            <button
              type="button"
              onClick={handleRenameCancel}
              className="text-gray-text hover:text-red-500 transition-colors p-1"
              aria-label="Cancel"
            >
              ✕
            </button>
          </form>
        ) : (
          <div className="flex justify-between items-center">
            <h2
              onClick={() => setIsEditing(true)}
              className="font-semibold text-navy-dark text-base md:text-lg cursor-pointer hover:text-primary-blue transition-colors"
            >
              {column.title}
            </h2>
            <button
              onClick={() => setIsEditing(true)}
              className="text-gray-text hover:text-primary-blue transition-colors p-1"
              aria-label="Rename column"
            >
              ✎
            </button>
          </div>
        )}
        <div className="h-1 bg-accent-yellow mt-2 rounded" />
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`
              flex-1 overflow-y-auto space-y-2 md:space-y-3 min-h-[100px]
              ${snapshot.isDraggingOver ? 'bg-gray-200 rounded' : ''}
            `}
          >
            {cards.map((card, index) => (
              <Card
                key={card.id}
                card={card}
                index={index}
                onDelete={onDeleteCard}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <div className="mt-3 md:mt-4">
        <AddCard onAdd={onAddCard} />
      </div>
    </div>
  );
}