import type { Task } from '../types';
import { useTaskStore } from '../store/useTaskStore';
import TaskItem from './TaskItem';

interface TaskListProps {
  assigneeFilter: string;
  categoryFilter: string;
  statusFilter: 'all' | 'incomplete' | 'completed';
  onEdit: (task: Task) => void;
}

export default function TaskList({ assigneeFilter, categoryFilter, statusFilter, onEdit }: TaskListProps) {
  const { state } = useTaskStore();

  const filtered = state.tasks.filter(t => {
    if (assigneeFilter && t.assigneeId !== assigneeFilter) return false;
    if (categoryFilter && t.categoryId !== categoryFilter) return false;
    if (statusFilter === 'completed' && !t.completed) return false;
    if (statusFilter === 'incomplete' && t.completed) return false;
    return true;
  });

  if (filtered.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <svg className="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <p className="text-sm">업무가 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {filtered.map(task => (
        <TaskItem key={task.id} task={task} onEdit={onEdit} />
      ))}
    </div>
  );
}
