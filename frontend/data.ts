import { BoardState } from './types';

export const initialBoardState: BoardState = {
  board: {
    columns: [
      {
        id: 'col-1',
        title: 'To Do',
        cardIds: ['card-1', 'card-2', 'card-3'],
      },
      {
        id: 'col-2',
        title: 'In Progress',
        cardIds: ['card-4', 'card-5'],
      },
      {
        id: 'col-3',
        title: 'Review',
        cardIds: ['card-6'],
      },
      {
        id: 'col-4',
        title: 'Testing',
        cardIds: ['card-7'],
      },
      {
        id: 'col-5',
        title: 'Done',
        cardIds: ['card-8', 'card-9', 'card-10'],
      },
    ],
  },
  cards: {
    'card-1': {
      id: 'card-1',
      title: 'Setup project structure',
      details: 'Initialize Next.js project with TypeScript and Tailwind CSS',
    },
    'card-2': {
      id: 'card-2',
      title: 'Design database schema',
      details: 'Create schema for users, boards, columns, and cards',
    },
    'card-3': {
      id: 'card-3',
      title: 'Implement authentication',
      details: 'Add login and registration functionality',
    },
    'card-4': {
      id: 'card-4',
      title: 'Build drag and drop',
      details: 'Implement card movement between columns',
    },
    'card-5': {
      id: 'card-5',
      title: 'Add card CRUD',
      details: 'Create, read, update, delete operations for cards',
    },
    'card-6': {
      id: 'card-6',
      title: 'Code review',
      details: 'Review pull requests from team members',
    },
    'card-7': {
      id: 'card-7',
      title: 'Unit testing',
      details: 'Write comprehensive unit tests for components',
    },
    'card-8': {
      id: 'card-8',
      title: 'Project setup',
      details: 'Completed initial project configuration',
    },
    'card-9': {
      id: 'card-9',
      title: 'Design system',
      details: 'Established color scheme and typography',
    },
    'card-10': {
      id: 'card-10',
      title: 'TypeScript setup',
      details: 'Configured TypeScript with strict mode',
    },
  },
};