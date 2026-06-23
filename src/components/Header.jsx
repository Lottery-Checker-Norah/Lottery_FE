import { Ticket } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg sticky top-0 z-20">
      <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm hover:bg-white/30 transition-colors">
            <Ticket className="w-7 h-7 text-amber-200 transform -rotate-12" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight leading-tight uppercase">
              Vina<span className="text-amber-200">Lottery</span>
            </h1>
            <p className="text-[11px] text-primary-100 font-medium tracking-widest uppercase">Cổng dò vé số & thống kê XSKT</p>
          </div>
        </div>
      </div>
    </header>
  );
}