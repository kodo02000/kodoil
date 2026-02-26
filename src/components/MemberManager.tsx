import { useState } from 'react';
import { useTaskStore } from '../store/useTaskStore';

const colorOptions = [
  { label: '파랑', value: 'bg-blue-100 text-blue-800' },
  { label: '보라', value: 'bg-purple-100 text-purple-800' },
  { label: '노랑', value: 'bg-yellow-100 text-yellow-800' },
  { label: '초록', value: 'bg-green-100 text-green-800' },
  { label: '빨강', value: 'bg-red-100 text-red-800' },
  { label: '분홍', value: 'bg-pink-100 text-pink-800' },
];

interface MemberManagerProps {
  onClose: () => void;
}

export default function MemberManager({ onClose }: MemberManagerProps) {
  const { state, addMember, deleteMember, addCategory, deleteCategory } = useTaskStore();
  const [newMemberName, setNewMemberName] = useState('');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState(colorOptions[0].value);

  const handleAddMember = () => {
    if (!newMemberName.trim()) return;
    addMember(newMemberName.trim());
    setNewMemberName('');
  };

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;
    addCategory(newCategoryName.trim(), newCategoryColor);
    setNewCategoryName('');
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100 sticky top-0 bg-white">
          <h2 className="text-lg font-semibold text-gray-800">팀 설정</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-4 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">팀원 관리</h3>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newMemberName}
                onChange={e => setNewMemberName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddMember()}
                placeholder="팀원 이름"
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
              <button
                onClick={handleAddMember}
                className="px-4 py-2 bg-indigo-500 text-white rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors"
              >
                추가
              </button>
            </div>
            <div className="space-y-1.5">
              {state.members.map(m => (
                <div key={m.id} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-sm text-gray-700">{m.name}</span>
                  <button
                    onClick={() => deleteMember(m.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
              {state.members.length === 0 && <p className="text-xs text-gray-400 text-center py-2">등록된 팀원이 없습니다.</p>}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">카테고리 관리</h3>
            <div className="space-y-2 mb-3">
              <input
                type="text"
                value={newCategoryName}
                onChange={e => setNewCategoryName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddCategory()}
                placeholder="카테고리 이름"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
              <div className="flex gap-1.5 flex-wrap">
                {colorOptions.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setNewCategoryColor(opt.value)}
                    className={`text-xs px-2.5 py-1 rounded-full border-2 transition-all ${opt.value} ${newCategoryColor === opt.value ? 'border-gray-500' : 'border-transparent'}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <button
                onClick={handleAddCategory}
                className="w-full py-2 bg-indigo-500 text-white rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors"
              >
                카테고리 추가
              </button>
            </div>
            <div className="space-y-1.5">
              {state.categories.map(c => (
                <div key={c.id} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.color}`}>{c.name}</span>
                  <button
                    onClick={() => deleteCategory(c.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
              {state.categories.length === 0 && <p className="text-xs text-gray-400 text-center py-2">등록된 카테고리가 없습니다.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
