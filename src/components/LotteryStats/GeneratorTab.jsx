import { Dices, RefreshCw, Sparkles } from 'lucide-react';

export default function GeneratorTab({
  isSpinning,
  luckyTicket,
  luckyType,
  onTypeChange,
  onGenerate,
  onResetTicket,
}) {
  return (
    <div className="space-y-6 text-center animate-in fade-in duration-300">
      <div className="flex justify-center bg-slate-200 p-1.5 rounded-lg max-w-xs mx-auto">
        <button
          onClick={() => {
            onTypeChange('ticket');
            onResetTicket();
          }}
          className={`flex-1 py-2.5 px-3 text-sm font-bold rounded-lg transition-all ${
            luckyType === 'ticket'
              ? 'bg-white text-slate-800 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          Vé Đặc biệt
        </button>
        <button
          onClick={() => {
            onTypeChange('pair');
            onResetTicket();
          }}
          className={`flex-1 py-2.5 px-3 text-sm font-bold rounded-lg transition-all ${
            luckyType === 'pair'
              ? 'bg-white text-slate-800 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          Cặp số loto
        </button>
      </div>

      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl py-10 px-6 border-2 border-primary-500/20 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/30 to-slate-950 opacity-60"></div>

        <div className="relative z-10 min-h-[120px] flex items-center justify-center gap-3">
          {isSpinning ? (
            <div className="flex gap-3">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="w-14 h-14 bg-gradient-to-b from-primary-400 to-primary-600 border-2 border-primary-300 text-white rounded-full flex items-center justify-center font-black animate-bounce shadow-lg"
                  style={{ animationDelay: `${item * 100}ms` }}
                >
                  ?
                </div>
              ))}
            </div>
          ) : luckyTicket.length > 0 ? (
            <div className="flex gap-3 flex-wrap justify-center">
              {luckyTicket.map((num, idx) => (
                <div
                  key={idx}
                  className="w-14 h-14 bg-gradient-to-b from-primary-500 to-primary-700 border-2 border-primary-300 text-white rounded-full flex items-center justify-center text-2xl font-black shadow-lg transform scale-100 hover:scale-110 transition-transform"
                >
                  {num}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-slate-400 text-base py-6 space-y-2">
              <Sparkles className="w-10 h-10 text-amber-300 mx-auto animate-pulse" />
              <p className="font-medium">Chạm nút để kích hoạt lồng quay cầu lộc phát</p>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isSpinning}
        className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-extrabold text-base py-4 px-4 rounded-xl shadow-lg hover:shadow-xl active:shadow-md active:translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSpinning ? (
          <>
            <RefreshCw className="w-6 h-6 animate-spin" /> Đang lắc cầu lộc...
          </>
        ) : (
          <>
            <Dices className="w-6 h-6" /> QUAY SỐ LẤY LỘC NGAY
          </>
        )}
      </button>
    </div>
  );
}