import { Camera, Sparkles, Upload, XCircle } from 'lucide-react';

export default function AiScannerSection({ preview, loading, onFileChange, onScan, onReset }) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-4">
        {!preview ? (
          <div className="p-5 grid grid-cols-2 gap-4">
            <label className="flex flex-col items-center justify-center h-36 bg-gradient-to-b from-red-50 to-white hover:from-red-100 border-2 border-dashed border-red-200 hover:border-red-400 rounded-xl cursor-pointer transition-all">
              <div className="bg-red-500 p-3 rounded-full mb-2 text-white shadow-md">
                <Camera className="w-6 h-6" />
              </div>
              <p className="text-sm text-red-700 font-bold">Chụp ảnh ngay</p>
              <input type="file" className="hidden" accept="image/*" capture="environment" onChange={(event) => onFileChange(event.target.files[0])} />
            </label>

            <label className="flex flex-col items-center justify-center h-36 bg-gradient-to-b from-slate-50 to-white hover:from-slate-100 border-2 border-dashed border-slate-200 hover:border-slate-300 rounded-xl cursor-pointer transition-all">
              <div className="bg-slate-700 p-3 rounded-full mb-2 text-white shadow-md">
                <Upload className="w-6 h-6" />
              </div>
              <p className="text-sm text-slate-700 font-bold">Tải ảnh lên</p>
              <input type="file" className="hidden" accept="image/*" onChange={(event) => onFileChange(event.target.files[0])} />
            </label>
          </div>
        ) : (
          <div className="relative p-2">
            <img src={preview} alt="Vé số" className="w-full h-48 object-cover rounded-xl" />
            <button onClick={onReset} className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 backdrop-blur-sm shadow-lg">
              <XCircle className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {preview && !loading && (
        <button onClick={onScan} className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-lg py-4 px-4 rounded-xl shadow-[0_8px_0_rgb(185,28,28)] active:shadow-[0_0px_0_rgb(185,28,28)] active:translate-y-2 transition-all flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5" /> QUÉT & DÒ KẾT QUẢ
        </button>
      )}
    </div>
  );
}