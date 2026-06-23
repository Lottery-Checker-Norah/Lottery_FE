import { BarChart3, Dices, HelpCircle } from 'lucide-react';

const TABS = [
  { id: 'analytics', label: 'Thống kê', icon: BarChart3 },
  { id: 'generator', label: 'Xin số đẹp', icon: Dices },
  { id: 'dreams', label: 'Sổ mơ', icon: HelpCircle },
];

export default function StatsTabs({ activeSubTab, onChange }) {
  return (
    <div className="bg-gradient-to-r from-slate-200 to-slate-100 text-slate-700 p-1.5 flex gap-1 rounded-xl mb-5">
      {TABS.map((tab) => {
        const Icon = tab.icon;

        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-lg transition-all ${
              activeSubTab === tab.id
                ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg'
                : 'text-slate-600 hover:text-slate-800 hover:bg-white/50'
            }`}
          >
            <Icon className="w-5 h-5" /> {tab.label}
          </button>
        );
      })}
    </div>
  );
}