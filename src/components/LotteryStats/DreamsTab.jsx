import { Search } from 'lucide-react';
import { DREAM_SUGGESTIONS } from './data';

export default function DreamsTab({ dreamSearch, onSearchChange, filteredDreams }) {
  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      <div className="relative">
        <input
          type="text"
          value={dreamSearch}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Nhập từ khóa giấc mơ (ví dụ: rắn, vàng, tiền...)"
          className="w-full bg-slate-50 border border-slate-300 rounded-xl py-3.5 pl-4 pr-11 text-base text-slate-800 focus:outline-none focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-100 transition-all"
        />
        <Search className="w-5 h-5 text-slate-400 absolute right-3.5 top-3.5" />
      </div>

      <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
        {filteredDreams.length > 0 ? (
          filteredDreams.map((item, idx) => (
            <div key={idx} className="bg-gradient-to-br from-slate-50 to-primary-50 p-4 rounded-lg border border-slate-200 space-y-2 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-bold text-slate-800 capitalize">Mơ thấy {item.keywords[0]}</span>
                <span className="bg-emerald-100 text-emerald-800 font-mono font-bold text-xs px-3 py-1.5 rounded-full border border-emerald-200 whitespace-nowrap">
                  Cặp số: {item.numbers}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed italic">{item.meaning}</p>
            </div>
          ))
        ) : dreamSearch.trim() ? (
          <div className="text-center py-8 text-slate-500 text-sm">
            Không tìm thấy từ giải mã cho từ khóa "{dreamSearch}". Thử tìm từ khác như "rắn", "vàng", "chó".
          </div>
        ) : (
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Gợi ý từ khóa tìm kiếm:</span>
            <div className="flex flex-wrap gap-2">
              {DREAM_SUGGESTIONS.map((word) => (
                <button
                  key={word}
                  onClick={() => onSearchChange(word)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2 px-3.5 rounded-lg border border-slate-300 transition-all hover:shadow-sm"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}