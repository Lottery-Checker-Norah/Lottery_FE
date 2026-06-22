import { Ticket } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-red-700 to-red-600 text-white shadow-md sticky top-0 z-20">
      <div className="max-w-md mx-auto px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-sm">
            <Ticket className="w-6 h-6 text-yellow-300 transform -rotate-12" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight leading-tight uppercase">
              Vina<span className="text-yellow-300">Lottery</span>
            </h1>
            <p className="text-[10px] text-red-100 font-medium tracking-widest uppercase">Cổng dò vé số & dữ liệu XSKT</p>
          </div>
        </div>
      </div>
    </header>
  );
}