import { AlertCircle, Loader2, TableProperties } from 'lucide-react';
import { PRIZE_ROWS_CONFIG, formatDateDisplay, getProvinceCode, getVietnameseDayOfWeek } from '../constants/lottery';

const renderPrizeNumbers = (value, config) => {
  if (!value) return <span className="text-slate-300">-</span>;

  const numbers = value.split(',');

  if (config.isStacked) {
    return (
      <div className="flex flex-col items-center justify-center gap-1 py-1 font-mono">
        {numbers.map((number, index) => (
          <span key={index} className={`${config.isRed ? 'text-red-600' : 'text-slate-800'} ${config.fontSize} tracking-wider`}>
            {number.trim()}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 font-mono">
      {numbers.map((number, index) => (
        <span key={index} className={`${config.isRed ? 'text-red-600' : 'text-slate-800'} ${config.fontSize} tracking-wider`}>
          {number.trim()}
        </span>
      ))}
    </div>
  );
};

export default function LotteryBoard({ boardResults, boardDate, loadingBoard }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-6 py-4 flex items-center justify-between font-bold text-base tracking-wide">
        <div className="flex items-center gap-3">
          <TableProperties className="w-5 h-5 text-amber-200" />
          <span>KẾT QUẢ XỔ SỐ MIỀN NAM</span>
        </div>
        <span className="text-xs text-primary-100 font-normal">Xem bảng tỉnh...</span>
      </div>

      {loadingBoard ? (
        <div className="flex items-center justify-center py-16 bg-white">
          <Loader2 className="w-8 h-8 text-primary-600 animate-spin mr-3" />
          <span className="text-sm font-bold text-slate-500">Đang tải bảng kết quả...</span>
        </div>
      ) : boardResults.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-center text-sm table-fixed">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-blue-700 font-extrabold">
                <th className="py-2.5 px-2 border-r border-slate-200 text-slate-700 text-xs w-[100px] shrink-0 font-extrabold uppercase">
                  {getVietnameseDayOfWeek(boardDate)}
                </th>
                {boardResults.map((result, index) => (
                  <th key={index} className="py-2.5 px-2 border-r border-slate-200 last:border-0 text-sm font-black text-blue-800">
                    {result.province}
                  </th>
                ))}
              </tr>

              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] font-medium">
                <td className="py-2 px-2 border-r border-slate-200 font-bold text-slate-600">{formatDateDisplay(boardDate)}</td>
                {boardResults.map((result, index) => (
                  <td key={index} className="py-2 px-2 border-r border-slate-200 last:border-0 font-mono text-[10px] text-slate-400">
                    {getProvinceCode(result.province, index)}
                  </td>
                ))}
              </tr>
            </thead>
            <tbody>
              {PRIZE_ROWS_CONFIG.map((prize, prizeIndex) => (
                <tr key={prizeIndex} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 px-1 border-r border-slate-200 bg-slate-50/70 font-bold text-xs text-slate-500 uppercase tracking-wide align-middle w-[100px] shrink-0">
                    {prize.label}
                  </td>
                  {boardResults.map((result, resultIndex) => (
                    <td key={resultIndex} className="py-3 px-2 border-r border-slate-200 last:border-0 align-middle">
                      {renderPrizeNumbers(result[prize.key], prize)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 bg-white px-4 text-center">
          <AlertCircle className="w-10 h-10 text-slate-300 mb-2" />
          <p className="text-sm font-bold text-slate-500">Chưa có dữ liệu cho ngày {formatDateDisplay(boardDate)}</p>
          <p className="text-xs text-slate-400 mt-1">Hệ thống sẽ tự động cập nhật ngay khi đài công bố kết quả</p>
        </div>
      )}
    </div>
  );
}