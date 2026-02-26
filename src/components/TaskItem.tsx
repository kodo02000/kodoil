import type { Task } from '../types';
import { useTaskStore } from '../store/useTaskStore';

const priorityLabel: Record<string, string> = { high: '높음', medium: '보통', low: '낮음' };
const priorityStyle: Record<string, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-green-100 text-green-700',
};

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export default function TaskItem({ task, onEdit }: TaskItemProps) {
  const { toggleTask, deleteTask, state } = useTaskStore();
  const member = state.members.find(m => m.id === task.assigneeId);
  const category = state.categories.find(c => c.id === task.categoryId);

  return (
    <div className={`bg-white rounded-xl border p-4 flex gap-3 transition-all ${task.completed ? 'opacity-60 border-gray-100' : 'border-gray-200 shadow-sm'}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        className="mt-1 w-4 h-4 accent-indigo-500 cursor-pointer flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className={`font-medium text-gray-800 truncate ${task.completed ? 'line-through text-gray-400' : ''}`}>
          {task.title}
        </p>
        {task.description && (
          <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">{task.description}</p>
        )}
        <div className="flex flex-wrap gap-1.5 mt-2">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityStyle[task.priority]}`}>
            {priorityLabel[task.priority]}
          </span>
          {category && (
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${category.color}`}>
              {category.name}
            </span>
          )}
          {member && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
              {member.name}
            </span>
          )}
        </div>
      </div>
      <div className="flex gap-1 flex-shrink-0">
        <button
          onClick={() => onEdit(task)}
          className="text-gray-400 hover:text-indigo-500 p-1 rounded transition-colors"
          title="수정"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="text-gray-400 hover:text-red-500 p-1 rounded transition-colors"
          title="삭제"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
