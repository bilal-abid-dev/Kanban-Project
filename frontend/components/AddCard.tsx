import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface AddCardProps {
  onAdd: (title: string, details: string) => void;
}

export function AddCard({ onAdd }: AddCardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim(), details.trim());
      setTitle('');
      setDetails('');
      setIsAdding(false);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDetails('');
    setIsAdding(false);
  };

  if (!isAdding) {
    return (
      <button
        onClick={() => setIsAdding(true)}
        className="w-full p-2 text-gray-text hover:text-primary-blue hover:bg-gray-100 rounded-lg transition-colors flex items-center justify-center gap-2 text-xs md:text-sm"
      >
        <Plus size={14} className="hidden md:block" />
        <Plus size={12} className="md:hidden" />
        <span className="hidden md:inline">Add Card</span>
        <span className="md:hidden">Add</span>
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-2 md:p-3 rounded-lg shadow-sm border border-gray-200">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Card title"
        className="w-full p-2 border border-gray-300 rounded mb-2 text-xs md:text-sm focus:outline-none focus:border-primary-blue"
        autoFocus
      />
      <textarea
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        placeholder="Card details (optional)"
        className="w-full p-2 border border-gray-300 rounded mb-2 text-xs md:text-sm focus:outline-none focus:border-primary-blue resize-none"
        rows={2}
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 bg-secondary-purple text-white py-2 px-3 md:px-4 rounded text-xs md:text-sm hover:bg-purple-800 transition-colors"
        >
          Add
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="flex-1 bg-gray-200 text-gray-700 py-2 px-3 md:px-4 rounded text-xs md:text-sm hover:bg-gray-300 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}