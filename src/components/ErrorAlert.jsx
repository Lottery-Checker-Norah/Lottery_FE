import { AlertCircle } from 'lucide-react';

export default function ErrorAlert({ message }) {
  return (
    <div className="bg-primary-50 border border-primary-200 p-4 rounded-xl flex items-start gap-3 shadow-md">
      <AlertCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
      <div className="text-sm text-primary-900">
        <p className="font-bold">Lỗi tra cứu</p>
        <p className="mt-1">{message}</p>
      </div>
    </div>
  );
}