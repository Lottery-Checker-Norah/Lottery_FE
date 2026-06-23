import { Loader2 } from 'lucide-react';

export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center p-12 bg-gradient-to-br from-slate-50 to-primary-50 rounded-2xl border border-slate-200 shadow-lg space-y-5">
      <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
      <p className="text-base font-bold text-slate-700 animate-pulse">Hệ thống đang truy xuất dữ liệu...</p>
    </div>
  );
}