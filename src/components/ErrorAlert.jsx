import { AlertCircle } from 'lucide-react';

export default function ErrorAlert({ message }) {
  return (
    <div className="bg-red-50 border border-red-200 p-4 rounded-xl flex items-start gap-3 shadow-sm">
      <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
      <div className="text-sm text-red-800">
        <p className="font-bold">Lỗi tra cứu</p>
        <p className="mt-1">{message}</p>
      </div>
    </div>
  );
}