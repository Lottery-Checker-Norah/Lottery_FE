import { AlertCircle, BadgeInfo, CheckCircle, RefreshCw, ScanText, ShieldAlert, Ticket, XCircle } from 'lucide-react';
import { formatMoney } from '../constants/lottery';

const formatDrawDate = (value) => {
  if (!value) return 'Không rõ';

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleDateString('vi-VN');
};

const isSuspiciousMessage = (message) => /cảnh báo|nguy cơ|không khớp/i.test(message || '');

export default function ResultSummary({ result, onReset }) {
  const isWinning = Boolean(result.result?.is_winning);
  const isSuspicious = isSuspiciousMessage(result.message);
  const missingFields = Array.isArray(result.missing_fields) ? result.missing_fields : [];
  const rawNumericTexts = Array.isArray(result.raw_numeric_texts) ? result.raw_numeric_texts : [];

  return (
    <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className={`rounded-2xl p-4 border shadow-lg ${isSuspicious ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-200'}`}>
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl ${isSuspicious ? 'bg-amber-100 text-amber-700' : isWinning ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
            {isSuspicious ? <ShieldAlert className="w-6 h-6" /> : isWinning ? <CheckCircle className="w-6 h-6" /> : <BadgeInfo className="w-6 h-6" />}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Kết quả quét vé</p>
            <h2 className="text-lg font-black text-slate-800 truncate">
              {isWinning ? 'Vé hợp lệ và trúng thưởng' : 'Vé đã được đọc và đối chiếu'}
            </h2>
          </div>
        </div>

        {result.message && (
          <div className={`mt-4 rounded-xl p-4 border flex items-start gap-3 ${isSuspicious ? 'bg-amber-100/70 border-amber-200 text-amber-900' : 'bg-blue-50 border-blue-200 text-blue-900'}`}>
            {isSuspicious ? <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" /> : <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />}
            <p className="text-sm leading-relaxed font-medium">{result.message}</p>
          </div>
        )}
      </div>

      {isWinning ? (
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-8 rounded-2xl text-white shadow-2xl shadow-emerald-600/40 text-center relative overflow-hidden border-2 border-emerald-400">
          <div className="absolute -top-10 -right-10 p-4 opacity-10">
            <Ticket className="w-40 h-40 transform rotate-12" />
          </div>
          <CheckCircle className="w-16 h-16 mx-auto mb-3 text-yellow-200 relative z-10 drop-shadow-lg" />
          <h2 className="text-4xl font-black uppercase tracking-widest relative z-10 text-yellow-100 drop-shadow-md">Trúng Thưởng!</h2>
          <p className="text-emerald-50 mt-2 font-bold text-xl relative z-10">{result.result.prize_name}</p>
          <div className="mt-6 bg-black/20 backdrop-blur-md rounded-xl py-5 px-6 inline-block border border-white/20 shadow-inner relative z-10">
            <span className="text-5xl font-black tracking-tight text-white drop-shadow-lg">{formatMoney(result.result.prize_value)}</span>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-slate-100 to-slate-200 p-8 rounded-2xl text-slate-700 text-center border-2 border-slate-300 shadow-lg">
          <XCircle className="w-16 h-16 mx-auto mb-3 text-slate-500" />
          <h2 className="text-3xl font-black uppercase tracking-wider text-slate-800">Rất tiếc, vé trật</h2>
          <p className="text-base mt-3 text-slate-600 font-medium">Chúc bạn thật nhiều may mắn lần sau!</p>
        </div>
      )}

      <div className="bg-white p-1.5 rounded-2xl shadow-lg border border-slate-200 relative">
        <div className="border border-dashed border-slate-300 m-1.5 p-5 rounded-xl bg-slate-50">
          <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest text-center mb-5">Thông tin vé dự thưởng</h3>

          <div className="grid grid-cols-2 gap-5 text-center mb-5 border-b border-dashed border-slate-300 pb-5">
            <div>
              <span className="text-[11px] text-slate-600 uppercase block font-bold mb-1.5">Đài quay</span>
              <p className="font-bold text-slate-800 text-base">{result.extracted?.province || 'Không rõ'}</p>
            </div>
            <div>
              <span className="text-[11px] text-slate-600 uppercase block font-bold mb-1.5">Ngày quay</span>
              <p className="font-bold text-slate-800 text-base">{formatDrawDate(result.extracted?.draw_date)}</p>
            </div>
          </div>

          <div>
            <span className="text-[11px] text-slate-600 block mb-3 font-bold uppercase text-center">Dãy Số</span>
            <div className="flex gap-2 justify-center">
              {result.extracted?.ticket_number?.split('').map((num, index) => (
                <div key={index} className="w-11 h-14 bg-white border-2 border-slate-300 rounded-lg flex items-center justify-center text-2xl font-black text-primary-600 shadow-md hover:shadow-lg transition-shadow">
                  {num}
                </div>
              )) || <div className="text-base text-slate-400 italic">Không xác định</div>}
            </div>
          </div>

          {(missingFields.length > 0 || rawNumericTexts.length > 0 || result.status) && (
            <div className="mt-5 grid gap-3">
              {result.status && (
                <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-slate-600 font-semibold text-sm">
                    <ScanText className="w-4 h-4 text-primary-500" />
                    <span>Trạng thái</span>
                  </div>
                  <span className="text-sm font-bold text-slate-800 capitalize">{result.status}</span>
                </div>
              )}

              {missingFields.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                  <div className="flex items-center gap-2 text-amber-800 font-semibold text-sm mb-2">
                    <ShieldAlert className="w-4 h-4" />
                    <span>Thiếu dữ liệu</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {missingFields.map((field) => (
                      <span key={field} className="text-xs font-bold text-amber-800 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-full">
                        {field}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {rawNumericTexts.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <div className="flex items-center gap-2 text-slate-600 font-semibold text-sm mb-2">
                    <BadgeInfo className="w-4 h-4 text-primary-500" />
                    <span>Văn bản số OCR</span>
                  </div>
                  <div className="space-y-2">
                    {rawNumericTexts.map((text, index) => (
                      <div key={index} className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 leading-relaxed">
                        {text}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <button onClick={onReset} className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-bold py-4 px-4 rounded-xl shadow-lg hover:shadow-xl active:shadow-md active:translate-y-1 transition-all flex items-center justify-center gap-3">
        <RefreshCw className="w-6 h-6" /> Thực hiện dò vé mới
      </button>
    </div>
  );
}