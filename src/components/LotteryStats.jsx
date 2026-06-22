import React, { useState, useMemo } from 'react';
import { Sparkles, Search, Dices, BarChart3, HelpCircle, Trophy, TrendingUp, RefreshCw, Flame, Snowflake } from 'lucide-react';

// Dữ liệu mô phỏng cho Sổ mơ lô đề Việt Nam
const DREAM_DICTIONARY = [
  { keywords: ["rắn", "ran", "mơ thấy rắn"], numbers: "32, 42, 72", meaning: "Giấc mơ về sự nhạy cảm, quyền lực hoặc sự biến đổi lớn sắp tới." },
  { keywords: ["tiền", "tien", "mơ thấy tiền", "nhặt được tiền"], numbers: "02, 52, 82", meaning: "Dấu hiệu của tài lộc hoặc mong muốn cải thiện tài chính." },
  { keywords: ["vàng", "vang", "mơ thấy vàng", "mua vàng"], numbers: "18, 24, 99", meaning: "Biểu trưng cho sự thịnh vượng, quý quý hoặc cơ hội đầu tư tốt." },
  { keywords: ["nước", "nuoc", "mơ thấy nước", "tắm", "sông", "biển"], numbers: "26, 37, 88", meaning: "Thể hiện trạng thái cảm xúc dạt dào hoặc cuộc sống đang trôi chảy êm đềm." },
  { keywords: ["chó", "cho", "mơ thấy chó", "chó cắn"], numbers: "29, 59, 95", meaning: "Đại diện cho tình bạn, lòng trung thành hoặc có chút lo ngại về sự phản bội." },
  { keywords: ["mèo", "meo", "mơ thấy mèo"], numbers: "14, 18, 58", meaning: "Biểu thị sự tò mò, độc lập hoặc một chút cảnh báo về kẻ tiểu nhân tiểu xảo." },
  { keywords: ["lửa", "lua", "mơ thấy lửa", "cháy nhà"], numbers: "07, 27, 67", meaning: "Tượng trưng cho khát vọng, nhiệt huyết mãnh liệt hoặc sự thanh lọc." },
  { keywords: ["người chết", "nguoi chet", "đám ma", "quan tài"], numbers: "03, 22, 43", meaning: "Thường là điềm báo rũ bỏ cái cũ để chào đón một sự khởi đầu mới tốt đẹp." },
  { keywords: ["xe máy", "xe may", "xe đạp", "ô tô", "tai nạn"], numbers: "12, 52, 97", meaning: "Hành trình di chuyển, khát vọng tự do hoặc nhắc nhở chú ý an toàn." },
  { keywords: ["nhà mới", "xây nhà", "mua nhà"], numbers: "15, 29, 89", meaning: "Dấu hiệu của sự ổn định, tích lũy tài sản và thăng tiến sự nghiệp." }
];

// Dữ liệu thống kê tần suất loto mô phỏng trong 30 ngày qua
const HOT_NUMBERS = [
  { num: "68", count: 18, pct: 90 },
  { num: "79", count: 15, pct: 75 },
  { num: "39", count: 14, pct: 70 },
  { num: "86", count: 12, pct: 60 }
];

const COLD_NUMBERS = [
  { num: "04", missed_days: 28 },
  { num: "15", missed_days: 25 },
  { num: "53", missed_days: 22 },
  { num: "91", missed_days: 19 }
];

const HEADS_FREQUENCY = [
  { head: "0", count: 32 }, { head: "1", count: 24 }, { head: "2", count: 28 },
  { head: "3", count: 41 }, { head: "4", count: 19 }, { head: "5", count: 35 },
  { head: "6", count: 45 }, { head: "7", count: 38 }, { head: "8", count: 42 },
  { head: "9", count: 30 }
];

export default function LotteryStats() {
  const [activeSubTab, setActiveSubTab] = useState('analytics'); // 'analytics', 'generator', 'dreams'
  
  // State cho bộ sinh số may mắn
  const [isSpinning, setIsWinning] = useState(false);
  const [luckyTicket, setLuckyTicket] = useState([]);
  const [luckyType, setLuckyType] = useState('ticket'); // 'ticket' (6 số) hoặc 'pair' (2 số)

  // State cho tra cứu sổ mơ
  const [dreamSearch, setDreamSearch] = useState('');

  const handleGenerateLuckyNumbers = () => {
    setIsWinning(true);
    setLuckyTicket([]);
    
    // Tạo hiệu ứng lắc lồng cầu quay số trong 1.2 giây
    setTimeout(() => {
      const generated = [];
      const length = luckyType === 'ticket' ? 6 : 2;
      for (let i = 0; i < length; i++) {
        generated.push(Math.floor(Math.random() * 10).toString());
      }
      setLuckyTicket(generated);
      setIsWinning(false);
    }, 1200);
  };

  const filteredDreams = useMemo(() => {
    if (!dreamSearch.trim()) return [];
    const query = dreamSearch.toLowerCase().trim();
    return DREAM_DICTIONARY.filter(item => 
      item.keywords.some(keyword => keyword.includes(query))
    );
  }, [dreamSearch]);

  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
      
      {/* ── THANH CHỌN TÍNH NĂNG CON ── */}
      <div className="bg-slate-900 text-white p-1 flex">
        <button 
          onClick={() => setActiveSubTab('analytics')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-bold rounded-xl transition-all ${activeSubTab === 'analytics' ? 'bg-red-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
        >
          <BarChart3 className="w-4 h-4" /> Thống kê
        </button>
        <button 
          onClick={() => setActiveSubTab('generator')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-bold rounded-xl transition-all ${activeSubTab === 'generator' ? 'bg-red-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
        >
          <Dices className="w-4 h-4" /> Xin số đẹp
        </button>
        <button 
          onClick={() => setActiveSubTab('dreams')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-bold rounded-xl transition-all ${activeSubTab === 'dreams' ? 'bg-red-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
        >
          <HelpCircle className="w-4 h-4" /> Sổ mơ
        </button>
      </div>

      {/* ── NỘI DUNG CHÂN THỰC THEO TAB ── */}
      <div className="p-5">
        
        {/* ==================== TAB 1: THỐNG KÊ LÔ TÔ CHUYÊN SÂU ==================== */}
        {activeSubTab === 'analytics' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {/* Mục A: Cặp số xuất hiện nhiều nhất / Lô gan */}
            <div className="grid grid-cols-2 gap-4">
              {/* Hot Numbers */}
              <div className="bg-red-50/50 p-4 rounded-xl border border-red-100">
                <div className="flex items-center gap-1.5 mb-3 text-red-700 font-bold text-xs uppercase tracking-wide">
                  <Flame className="w-4 h-4 text-red-500" />
                  <span>Xuất hiện nhiều</span>
                </div>
                <div className="space-y-3">
                  {HOT_NUMBERS.map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                        <span className="bg-red-500 text-white px-2 py-0.5 rounded text-[10px] font-mono">{item.num}</span>
                        <span>{item.count} lần</span>
                      </div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-red-500 h-full rounded-full transition-all" style={{ width: `${item.pct}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cold Numbers (Lô Gan) */}
              <div className="bg-blue-50/40 p-4 rounded-xl border border-blue-100">
                <div className="flex items-center gap-1.5 mb-3 text-blue-800 font-bold text-xs uppercase tracking-wide">
                  <Snowflake className="w-4 h-4 text-blue-500" />
                  <span>Lô gan lâu về</span>
                </div>
                <div className="space-y-3">
                  {COLD_NUMBERS.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between border-b border-dashed border-slate-200 last:border-0 pb-1.5 last:pb-0">
                      <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-mono font-bold">{item.num}</span>
                      <span className="text-xs font-semibold text-slate-600">{item.missed_days} ngày chưa ra</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mục B: Tần suất đầu số */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex items-center gap-1.5 mb-3 text-slate-700 font-bold text-xs uppercase tracking-wide">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                <span>Tần suất xuất hiện theo Đầu số</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {HEADS_FREQUENCY.map((item, idx) => (
                  <div key={idx} className="bg-white p-2.5 rounded-lg border border-slate-200 text-center shadow-xs">
                    <span className="text-[10px] text-slate-400 font-medium block">Đầu {item.head}</span>
                    <span className="text-sm font-black text-slate-800">{item.count}</span>
                    <span className="text-[8px] text-emerald-600 font-bold block mt-0.5">lượt</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: QUAY SỐ LẮC LỒNG CẦU ==================== */}
        {activeSubTab === 'generator' && (
          <div className="space-y-5 text-center animate-in fade-in duration-300">
            
            <div className="flex justify-center bg-slate-100 p-1 rounded-xl max-w-[240px] mx-auto mb-2">
              <button 
                onClick={() => { setLuckyType('ticket'); setLuckyTicket([]); }}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${luckyType === 'ticket' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
              >
                Vé Đặc biệt
              </button>
              <button 
                onClick={() => { setLuckyType('pair'); setLuckyTicket([]); }}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${luckyType === 'pair' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
              >
                Cặp số loto
              </button>
            </div>

            <div className="bg-slate-900 rounded-2xl py-8 px-4 border-2 border-red-500/10 shadow-inner relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/60 to-slate-950 opacity-90"></div>
              
              {/* Giao diện quay số hoặc hiển thị quả bóng */}
              <div className="relative z-10 min-h-[96px] flex items-center justify-center gap-2">
                {isSpinning ? (
                  <div className="flex gap-2">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-12 h-12 bg-radial-gradient from-red-400 to-red-600 border-2 border-red-400 text-white rounded-full flex items-center justify-center font-black animate-bounce shadow-lg" style={{ animationDelay: `${i * 100}ms` }}>
                        ?
                      </div>
                    ))}
                  </div>
                ) : luckyTicket.length > 0 ? (
                  <div className="flex gap-2 flex-wrap justify-center">
                    {luckyTicket.map((num, i) => (
                      <div key={i} className="w-12 h-12 bg-gradient-to-b from-red-500 to-red-700 border-2 border-yellow-400 text-white rounded-full flex items-center justify-center text-xl font-black shadow-lg transform scale-100 hover:scale-110 transition-transform">
                        {num}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-slate-400 text-sm py-4">
                    <Sparkles className="w-8 h-8 text-yellow-400 mx-auto mb-2 animate-pulse" />
                    Chạm nút để kích hoạt lồng quay cầu lộc phát
                  </div>
                )}
              </div>
            </div>

            <button 
              onClick={handleGenerateLuckyNumbers}
              disabled={isSpinning}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-md py-3.5 px-4 rounded-xl shadow-[0_4px_0_rgb(185,28,28)] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
            >
              {isSpinning ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" /> Đang lắc cầu lộc...
                </>
              ) : (
                <>
                  <Dices className="w-5 h-5" /> QUAY SỐ LẤY LỘC NGAY
                </>
              )}
            </button>
          </div>
        )}

        {/* ==================== TAB 3: SỔ MƠ GIẢI MÃ GIẤC MƠ ==================== */}
        {activeSubTab === 'dreams' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            
            {/* Thanh Tìm kiếm Giấc Mơ */}
            <div className="relative">
              <input 
                type="text" 
                value={dreamSearch}
                onChange={(e) => setDreamSearch(e.target.value)}
                placeholder="Nhập từ khóa giấc mơ (ví dụ: rắn, vàng, tiền...)"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-4 pr-10 text-sm text-slate-800 focus:outline-none focus:border-red-500 focus:bg-white transition-colors"
              />
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
            </div>

            {/* Danh sách hiển thị kết quả giấc mơ */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {filteredDreams.length > 0 ? (
                filteredDreams.map((item, idx) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-800 capitalize">Mơ thấy {item.keywords[0]}</span>
                      <span className="bg-emerald-100 text-emerald-800 font-mono font-bold text-xs px-2.5 py-0.5 rounded-full border border-emerald-200">
                        Cặp số: {item.numbers}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed italic">{item.meaning}</p>
                  </div>
                ))
              ) : dreamSearch.trim() ? (
                <div className="text-center py-6 text-slate-400 text-xs">
                  Không tìm thấy từ giải mã cho từ khóa "{dreamSearch}". Thử tìm từ khác như "rắn", "vàng", "chó".
                </div>
              ) : (
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Gợi ý từ khóa tìm kiếm:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {["Rắn", "Nhặt được tiền", "Lửa cháy", "Chó cắn", "Mèo", "Xe máy"].map((word, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setDreamSearch(word)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold py-1.5 px-3 rounded-lg border border-slate-200/60 transition-colors"
                      >
                        {word}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}