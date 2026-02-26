import { useTaskStore } from '../store/useTaskStore';

export default function Dashboard() {
  const { state } = useTaskStore();
  const { tasks, members } = state;

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const incomplete = total - completed;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="mb-6">
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 text-center">
          <p className="text-3xl font-bold text-gray-800">{total}</p>
          <p className="text-sm text-gray-500 mt-1">전체 업무</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 text-center">
          <p className="text-3xl font-bold text-green-600">{completed}</p>
          <p className="text-sm text-gray-500 mt-1">완료</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 text-center">
          <p className="text-3xl font-bold text-orange-500">{incomplete}</p>
          <p className="text-sm text-gray-500 mt-1">진행 중</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">전체 진행률</span>
          <span className="text-sm font-semibold text-indigo-600">{progress}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2.5">
          <div
            className="bg-indigo-500 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {members.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <p className="text-sm font-medium text-gray-700 mb-3">담당자별 현황</p>
          <div className="space-y-2">
            {members.map(member => {
              const memberTasks = tasks.filter(t => t.assigneeId === member.id);
              const memberDone = memberTasks.filter(t => t.completed).length;
              const memberTotal = memberTasks.length;
              const memberProgress = memberTotal === 0 ? 0 : Math.round((memberDone / memberTotal) * 100);
              return (
                <div key={member.id} className="flex items-center gap-3">
                  <span className="text-sm text-gray-600 w-20 truncate">{member.name}</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-indigo-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${memberProgress}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 w-14 text-right">{memberDone}/{memberTotal}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
