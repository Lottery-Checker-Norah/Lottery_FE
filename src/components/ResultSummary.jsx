import { AlertCircle, CheckCircle, Ticket, XCircle, RefreshCw } from 'lucide-react';
import { formatMoney } from '../constants/lottery';

export default function ResultSummary({ result, onReset }) {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {result.result?.is_winning ? (
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 p-6 rounded-2xl text-white shadow-xl shadow-emerald-600/30 text-center relative overflow-hidden border-2 border-emerald-400">
          <div className="absolute -top-10 -right-10 p-4 opacity-10">
            <Ticket className="w-40 h-40 transform rotate-12" />
          </div>
          <CheckCircle className="w-16 h-16 mx-auto mb-3 text-yellow-300 relative z-10 drop-shadow-md" />
          <h2 className="text-3xl font-black uppercase tracking-wide relative z-10 text-yellow-300 drop-shadow-sm">Trúng Thưởng!</h2>
          <p className="text-emerald-50 mt-1 font-bold text-lg relative z-10">{result.result.prize_name}</p>
          <div className="mt-5 bg-black/20 backdrop-blur-md rounded-xl py-4 px-6 inline-block border border-white/20 shadow-inner relative z-10">
            <span className="text-4xl font-black tracking-tight text-white drop-shadow-md">{formatMoney(result.result.prize_value)}</span>
          </div>
        </div>
      ) : (
        <div className="bg-slate-200 p-8 rounded-2xl text-slate-600 text-center border-2 border-slate-300 shadow-sm">
          <XCircle className="w-14 h-14 mx-auto mb-3 text-slate-400" />
          <h2 className="text-2xl font-black uppercase tracking-wide text-slate-700">Rất tiếc, vé trật</h2>
          <p className="text-sm mt-2 text-slate-500 font-medium">Chúc bạn thật nhiều may mắn lần sau!</p>
        </div>
      )}

      <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-200 relative">
        <div className="border border-dashed border-slate-300 m-1 p-4 rounded-xl bg-slate-50">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-4">Thông tin vé dự thưởng</h3>

          <div className="grid grid-cols-2 gap-4 text-center mb-4 border-b border-dashed border-slate-300 pb-4">
            <div>
              <span className="text-[10px] text-slate-500 uppercase block font-semibold mb-1">Đài quay</span>
              <p className="font-bold text-slate-800 text-sm">{result.extracted.province || 'Không rõ'}</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 uppercase block font-semibold mb-1">Ngày quay</span>
              <p className="font-bold text-slate-800 text-sm">{result.extracted.draw_date ? new Date(result.extracted.draw_date).toLocaleDateString('vi-VN') : 'Không rõ'}</p>
            </div>
          </div>

          <div>
            <span className="text-[10px] text-slate-500 block mb-2 font-bold uppercase text-center">Dãy Số</span>
            <div className="flex gap-1.5 justify-center">
              {result.extracted.ticket_number?.split('').map((num, index) => (
                <div key={index} className="w-10 h-12 bg-white border-2 border-slate-200 rounded-lg flex items-center justify-center text-2xl font-black text-red-600 shadow-sm">
                  {num}
                </div>
              )) || <div className="text-sm text-slate-400 italic">Không xác định</div>}
            </div>
          </div>
        </div>

        {result.message && (
          <div className="mt-3 mx-2 mb-2 bg-blue-50/80 text-blue-800 text-xs p-3 rounded-lg flex items-start gap-2 border border-blue-100">
            <AlertCircle className="w-4 h-4 shrink-0 text-blue-500" />
            <p className="leading-relaxed font-medium">{result.message}</p>
          </div>
        )}
      </div>

      <button onClick={onReset} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mt-4">
        <RefreshCw className="w-5 h-5" /> Thực hiện dò vé mới
      </button>
    </div>
  );
}