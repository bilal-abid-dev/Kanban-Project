import React from 'react';
import { Trash2 } from 'lucide-react';
import { Draggable } from '@hello-pangea/dnd';
import { Card as CardType } from '../types';

interface CardProps {
  card: CardType;
  index: number;
  onDelete: (cardId: string) => void;
}

export function Card({ card, index, onDelete }: CardProps) {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`
            bg-white p-3 md:p-4 rounded-lg shadow-sm border border-gray-200
            transition-all duration-200
            ${snapshot.isDragging ? 'shadow-lg rotate-2' : 'hover:shadow-md'}
          `}
        >
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-semibold text-navy-dark text-xs md:text-sm">
              {card.title}
            </h3>
            <button
              onClick={() => onDelete(card.id)}
              className="text-gray-text hover:text-red-500 transition-colors p-1 hover:bg-gray-100 rounded"
              aria-label="Delete card"
            >
              <Trash2 size={14} className="hidden md:block" />
              <Trash2 size={12} className="md:hidden" />
            </button>
          </div>
          {card.details && (
            <p className="text-gray-text text-xs md:text-sm mt-2">{card.details}</p>
          )}
        </div>
      )}
    </Draggable>
  );
}