import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { AppState, AppAction, Task, Member, Category } from '../types';

const STORAGE_KEY = 'team-checklist-state';

const defaultCategories: Category[] = [
  { id: 'cat-1', name: '개발', color: 'bg-blue-100 text-blue-800' },
  { id: 'cat-2', name: '디자인', color: 'bg-purple-100 text-purple-800' },
  { id: 'cat-3', name: '기획', color: 'bg-yellow-100 text-yellow-800' },
];

const defaultMembers: Member[] = [
  { id: 'mem-1', name: '김팀장' },
  { id: 'mem-2', name: '이개발' },
  { id: 'mem-3', name: '박디자인' },
];

const initialState: AppState = {
  tasks: [],
  members: defaultMembers,
  categories: defaultCategories,
};

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return initialState;
}

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return { ...state, tasks: state.tasks.map(t => t.id === action.payload.id ? action.payload : t) };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };
    case 'TOGGLE_TASK':
      return { ...state, tasks: state.tasks.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t) };
    case 'ADD_MEMBER':
      return { ...state, members: [...state.members, action.payload] };
    case 'DELETE_MEMBER':
      return { ...state, members: state.members.filter(m => m.id !== action.payload) };
    case 'ADD_CATEGORY':
      return { ...state, categories: [...state.categories, action.payload] };
    case 'DELETE_CATEGORY':
      return { ...state, categories: state.categories.filter(c => c.id !== action.payload) };
    default:
      return state;
  }
}

interface TaskStoreContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  addMember: (name: string) => void;
  deleteMember: (id: string) => void;
  addCategory: (name: string, color: string) => void;
  deleteCategory: (id: string) => void;
}

const TaskStoreContext = createContext<TaskStoreContextValue | null>(null);

export function TaskStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    dispatch({ type: 'ADD_TASK', payload: { ...task, id: crypto.randomUUID(), createdAt: new Date().toISOString() } });
  };
  const updateTask = (task: Task) => dispatch({ type: 'UPDATE_TASK', payload: task });
  const deleteTask = (id: string) => dispatch({ type: 'DELETE_TASK', payload: id });
  const toggleTask = (id: string) => dispatch({ type: 'TOGGLE_TASK', payload: id });
  const addMember = (name: string) => dispatch({ type: 'ADD_MEMBER', payload: { id: crypto.randomUUID(), name } });
  const deleteMember = (id: string) => dispatch({ type: 'DELETE_MEMBER', payload: id });
  const addCategory = (name: string, color: string) => dispatch({ type: 'ADD_CATEGORY', payload: { id: crypto.randomUUID(), name, color } });
  const deleteCategory = (id: string) => dispatch({ type: 'DELETE_CATEGORY', payload: id });

  return (
    <TaskStoreContext.Provider value={{ state, dispatch, addTask, updateTask, deleteTask, toggleTask, addMember, deleteMember, addCategory, deleteCategory }}>
      {children}
    </TaskStoreContext.Provider>
  );
}

export function useTaskStore() {
  const ctx = useContext(TaskStoreContext);
  if (!ctx) throw new Error('useTaskStore must be used within TaskStoreProvider');
  return ctx;
}
