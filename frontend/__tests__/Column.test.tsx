import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { AddCard } from '../components/AddCard';
import { Column as ColumnType, Card as CardType } from '../types';

describe('Column Components', () => {
  describe('AddCard', () => {
    const mockOnAdd = jest.fn();

    it('shows add card button initially', () => {
      render(<AddCard onAdd={mockOnAdd} />);

      expect(screen.getByText('Add Card')).toBeInTheDocument();
    });

    it('opens add card form when button is clicked', () => {
      render(<AddCard onAdd={mockOnAdd} />);

      fireEvent.click(screen.getByText('Add Card'));
      
      expect(screen.getByPlaceholderText('Card title')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Card details (optional)')).toBeInTheDocument();
    });

    it('calls onAdd when form is submitted', () => {
      render(<AddCard onAdd={mockOnAdd} />);

      fireEvent.click(screen.getByText('Add Card'));
      
      const titleInput = screen.getByPlaceholderText('Card title');
      const detailsInput = screen.getByPlaceholderText('Card details (optional)');
      
      fireEvent.change(titleInput, { target: { value: 'New Card' } });
      fireEvent.change(detailsInput, { target: { value: 'New Details' } });
      
      fireEvent.click(screen.getByText('Add'));
      
      expect(mockOnAdd).toHaveBeenCalledWith('New Card', 'New Details');
    });

    it('cancels when cancel button is clicked', () => {
      render(<AddCard onAdd={mockOnAdd} />);

      fireEvent.click(screen.getByText('Add Card'));
      fireEvent.change(screen.getByPlaceholderText('Card title'), { target: { value: 'Test' } });
      fireEvent.click(screen.getByText('Cancel'));
      
      expect(screen.getByText('Add Card')).toBeInTheDocument();
      expect(screen.queryByPlaceholderText('Card title')).not.toBeInTheDocument();
    });
  });
});