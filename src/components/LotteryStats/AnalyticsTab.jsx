import { Flame, Snowflake, TrendingUp } from 'lucide-react';

function StatCard({ title, accentClassName, icon: Icon, iconClassName, items, renderItem }) {
  return (
    <div className={`${accentClassName} p-5 rounded-xl border shadow-sm`}>
      <div className={`flex items-center gap-2 mb-4 font-bold text-sm uppercase tracking-wide ${iconClassName.text}`}>
        <Icon className={`w-5 h-5 ${iconClassName.icon}`} />
        <span>{title}</span>
      </div>
      <div className="space-y-3">
        {items.map(renderItem)}
      </div>
    </div>
  );
}

export default function AnalyticsTab({ hotNumbers, coldNumbers, headsFrequency }) {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="grid grid-cols-2 gap-4">
        <StatCard
          title="Xuất hiện nhiều"
          accentClassName="bg-primary-50 border-primary-200"
          icon={Flame}
          iconClassName={{ text: 'text-primary-700', icon: 'text-primary-500' }}
          items={hotNumbers}
          renderItem={(item, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <span className="bg-primary-500 text-white px-2.5 py-1 rounded text-[11px] font-mono">{item.num}</span>
                <span className="text-slate-600">{item.count} lần</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-primary-500 h-full rounded-full transition-all" style={{ width: `${item.pct}%` }}></div>
              </div>
            </div>
          )}
        />

        <StatCard
          title="Lô gan lâu về"
          accentClassName="bg-blue-50 border-blue-200"
          icon={Snowflake}
          iconClassName={{ text: 'text-blue-700', icon: 'text-blue-500' }}
          items={coldNumbers}
          renderItem={(item, idx) => (
            <div key={idx} className="flex items-center justify-between border-b border-dashed border-slate-300 last:border-0 pb-2 last:pb-0">
              <span className="bg-blue-600 text-white px-2.5 py-1 rounded text-[11px] font-mono font-bold">{item.num}</span>
              <span className="text-xs font-semibold text-slate-600">{item.missed_days} ngày chưa ra</span>
            </div>
          )}
        />
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4 text-slate-700 font-bold text-sm uppercase tracking-wide">
          <TrendingUp className="w-5 h-5 text-emerald-500" />
          <span>Tần suất xuất hiện theo Đầu số</span>
        </div>
        <div className="grid grid-cols-5 gap-2.5">
          {headsFrequency.map((item, idx) => (
            <div key={idx} className="bg-white p-3 rounded-lg border border-slate-300 text-center shadow-md hover:shadow-lg transition-shadow">
              <span className="text-[11px] text-slate-500 font-medium block">Đầu {item.head}</span>
              <span className="text-lg font-black text-slate-800 block">{item.count}</span>
              <span className="text-[10px] text-emerald-600 font-bold block mt-1">lượt</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}