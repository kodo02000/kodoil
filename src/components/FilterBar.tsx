import { useTaskStore } from '../store/useTaskStore';

interface FilterBarProps {
  assigneeFilter: string;
  categoryFilter: string;
  statusFilter: 'all' | 'incomplete' | 'completed';
  onAssigneeChange: (v: string) => void;
  onCategoryChange: (v: string) => void;
  onStatusChange: (v: 'all' | 'incomplete' | 'completed') => void;
}

export default function FilterBar({
  assigneeFilter,
  categoryFilter,
  statusFilter,
  onAssigneeChange,
  onCategoryChange,
  onStatusChange,
}: FilterBarProps) {
  const { state } = useTaskStore();
  const { members, categories } = state;

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <select
        value={assigneeFilter}
        onChange={e => onAssigneeChange(e.target.value)}
        className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
      >
        <option value="">전체 담당자</option>
        {members.map(m => (
          <option key={m.id} value={m.id}>{m.name}</option>
        ))}
      </select>

      <select
        value={categoryFilter}
        onChange={e => onCategoryChange(e.target.value)}
        className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
      >
        <option value="">전체 카테고리</option>
        {categories.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <select
        value={statusFilter}
        onChange={e => onStatusChange(e.target.value as 'all' | 'incomplete' | 'completed')}
        className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
      >
        <option value="all">전체 상태</option>
        <option value="incomplete">진행 중</option>
        <option value="completed">완료</option>
      </select>
    </div>
  );
}
