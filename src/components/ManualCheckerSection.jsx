import { MapPin, Ticket } from 'lucide-react';

export default function ManualCheckerSection({
  provinces,
  manualTicket,
  manualProvince,
  manualDate,
  loading,
  onTicketChange,
  onProvinceChange,
  onDateChange,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Nhập 6 Số Vé Của Bạn</label>
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={manualTicket}
          onChange={(event) => onTicketChange(event.target.value.replace(/\D/g, ''))}
          placeholder="Ví dụ: 871799"
          className="w-full text-center text-3xl font-black text-red-600 bg-slate-50 border-2 border-slate-200 rounded-xl py-3 focus:outline-none focus:border-red-500 focus:bg-white transition-colors tracking-widest placeholder:text-slate-300 placeholder:font-medium"
          required
          disabled={loading}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Đài Mở Thưởng</label>
          <div className="relative">
            <select
              value={manualProvince}
              onChange={(event) => onProvinceChange(event.target.value)}
              className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 font-semibold rounded-lg py-3 pl-3 pr-8 focus:outline-none focus:border-red-500"
              disabled={loading}
            >
              {provinces.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
            <MapPin className="w-4 h-4 text-slate-400 absolute right-3 top-3.5 pointer-events-none" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Ngày Mở Thưởng</label>
          <input
            type="date"
            value={manualDate}
            onChange={(event) => onDateChange(event.target.value)}
            className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 font-semibold rounded-lg py-3 px-3 focus:outline-none focus:border-red-500"
            required
            disabled={loading}
          />
        </div>
      </div>

      <button type="submit" disabled={loading} className="w-full bg-slate-800 hover:bg-slate-900 text-white font-extrabold text-lg py-4 mt-2 rounded-xl shadow-[0_6px_0_rgb(30,41,59)] active:shadow-[0_0px_0_rgb(30,41,59)] active:translate-y-[6px] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
        <Ticket className="w-5 h-5" /> DÒ KẾT QUẢ NHANH
      </button>
    </form>
  );
}