import { Keyboard, Sparkles } from 'lucide-react';

export default function TabSwitcher({ activeTab, onChangeTab }) {
  return (
    <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 flex mb-4">
      <button
        onClick={() => onChangeTab('ai')}
        className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition-all ${
          activeTab === 'ai' ? 'bg-red-50 text-red-600 shadow-sm border border-red-100' : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <Sparkles className="w-4 h-4" /> Dò bằng Ảnh AI
      </button>
      <button
        onClick={() => onChangeTab('manual')}
        className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition-all ${
          activeTab === 'manual' ? 'bg-red-50 text-red-600 shadow-sm border border-red-100' : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <Keyboard className="w-4 h-4" /> Dò Thủ Công
      </button>
    </div>
  );
}