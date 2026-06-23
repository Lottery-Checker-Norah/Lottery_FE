import { Camera, Sparkles, Upload, XCircle } from 'lucide-react';

export default function AiScannerSection({ preview, loading, onFileChange, onScan, onReset }) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden mb-5">
        {!preview ? (
          <div className="p-6 grid grid-cols-2 gap-5">
            <label className="flex flex-col items-center justify-center h-48 bg-gradient-to-b from-primary-50 to-white hover:from-primary-100 border-2 border-dashed border-primary-200 hover:border-primary-400 rounded-xl cursor-pointer transition-all">
              <div className="bg-primary-500 p-4 rounded-full mb-3 text-white shadow-md">
                <Camera className="w-7 h-7" />
              </div>
              <p className="text-base text-primary-700 font-bold">Chụp ảnh ngay</p>
              <input type="file" className="hidden" accept="image/*" capture="environment" onChange={(event) => onFileChange(event.target.files[0])} />
            </label>

            <label className="flex flex-col items-center justify-center h-48 bg-gradient-to-b from-slate-50 to-white hover:from-slate-100 border-2 border-dashed border-slate-300 hover:border-slate-400 rounded-xl cursor-pointer transition-all">
              <div className="bg-slate-600 p-4 rounded-full mb-3 text-white shadow-md">
                <Upload className="w-7 h-7" />
              </div>
              <p className="text-base text-slate-700 font-bold">Tải ảnh lên</p>
              <input type="file" className="hidden" accept="image/*" onChange={(event) => onFileChange(event.target.files[0])} />
            </label>
          </div>
        ) : (
          <div className="relative p-4">
            <img src={preview} alt="Vé số" className="w-full h-64 object-cover rounded-xl" />
            <button onClick={onReset} className="absolute top-6 right-6 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 backdrop-blur-sm shadow-lg transition-all">
              <XCircle className="w-6 h-6" />
            </button>
          </div>
        )}
      </div>

      {preview && !loading && (
        <button onClick={onScan} className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-extrabold text-lg py-5 px-4 rounded-xl shadow-lg hover:shadow-xl active:shadow-md active:translate-y-1 transition-all flex items-center justify-center gap-3">
          <Sparkles className="w-6 h-6" /> QUÉT & DÒ KẾT QUẢ
        </button>
      )}
    </div>
  );
}