import { Loader2 } from 'lucide-react';

export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center p-10 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-4">
      <Loader2 className="w-10 h-10 text-red-600 animate-spin" />
      <p className="text-sm font-bold text-slate-600 animate-pulse">Hệ thống đang truy xuất dữ liệu...</p>
    </div>
  );
}