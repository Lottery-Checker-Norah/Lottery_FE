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
    <form onSubmit={onSubmit} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div>
        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Nhập 6 Số Vé Của Bạn</label>
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={manualTicket}
          onChange={(event) => onTicketChange(event.target.value.replace(/\D/g, ''))}
          placeholder="Ví dụ: 871799"
          className="w-full text-center text-4xl font-black text-primary-600 bg-primary-50 border-2 border-primary-200 rounded-xl py-4 focus:outline-none focus:border-primary-500 focus:bg-white transition-all tracking-widest placeholder:text-slate-400 placeholder:font-medium"
          required
          disabled={loading}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Đài Mở Thưởng</label>
          <div className="relative">
            <select
              value={manualProvince}
              onChange={(event) => onProvinceChange(event.target.value)}
              className="w-full appearance-none bg-slate-50 border border-slate-300 text-slate-700 font-semibold rounded-lg py-3 pl-3 pr-8 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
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
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Ngày Mở Thưởng</label>
          <input
            type="date"
            value={manualDate}
            onChange={(event) => onDateChange(event.target.value)}
            className="w-full appearance-none bg-slate-50 border border-slate-300 text-slate-700 font-semibold rounded-lg py-3 px-3 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
            required
            disabled={loading}
          />
        </div>
      </div>

      <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-extrabold text-lg py-4 mt-3 rounded-xl shadow-lg hover:shadow-xl active:shadow-md active:translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed">
        <Ticket className="w-6 h-6" /> DÒ KẾT QUẢ NHANH
      </button>
    </form>
  );
}