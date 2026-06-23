import { Keyboard, Sparkles } from 'lucide-react';

export default function TabSwitcher({ activeTab, onChangeTab }) {
  return (
    <div className="bg-white p-1.5 rounded-xl shadow-md border border-slate-200 flex gap-1">
      <button
        onClick={() => onChangeTab('ai')}
        className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 text-sm font-bold rounded-lg transition-all ${
          activeTab === 'ai' ? 'bg-primary-50 text-primary-600 shadow-md border border-primary-100' : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <Sparkles className="w-5 h-5" /> Dò bằng Ảnh AI
      </button>
      <button
        onClick={() => onChangeTab('manual')}
        className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 text-sm font-bold rounded-lg transition-all ${
          activeTab === 'manual' ? 'bg-primary-50 text-primary-600 shadow-md border border-primary-100' : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <Keyboard className="w-5 h-5" /> Dò Thủ Công
      </button>
    </div>
  );
}