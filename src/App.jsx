import { useState } from "react";
import {
  Upload,
  Ticket,
  Calendar,
  MapPin,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  RefreshCw,
  Camera,
} from "lucide-react";

export default function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Xử lý khi người dùng chọn file hoặc chụp ảnh xong
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
      setError(null);
    }
  };

  // Gửi file lên backend FastAPI
  const handleScan = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      // Đảm bảo URL này khớp với backend của bạn
      const response = await fetch(
        "http://localhost:8000/api/lottery/check-ocr",
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Có lỗi xảy ra khi phân tích hình ảnh.");
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Reset ứng dụng về trạng thái ban đầu
  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  // Format tiền tệ VNĐ
  const formatMoney = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-12">
      {/* Header */}
      <header className="bg-red-600 text-white p-4 shadow-md sticky top-0 z-10">
        <div className="max-w-md mx-auto flex items-center justify-center gap-2">
          <Ticket className="w-6 h-6" />
          <h1 className="text-xl font-bold tracking-wide">
            VinaLottery Scanner
          </h1>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 mt-6 space-y-6">
        {/* Khu vực Nhập liệu / Preview Ảnh */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {!preview ? (
            <div className="p-4 grid grid-cols-2 gap-4">
              {/* Nút Chụp Ảnh (Ưu tiên kích hoạt Camera sau trên mobile) */}
              <label className="flex flex-col items-center justify-center h-40 bg-red-50 hover:bg-red-100 border-2 border-dashed border-red-200 rounded-xl cursor-pointer transition-colors">
                <div className="bg-red-500 p-3 rounded-full mb-3 text-white shadow-md">
                  <Camera className="w-6 h-6" />
                </div>
                <p className="text-sm text-red-700 font-bold">Chụp ảnh ngay</p>
                <p className="text-[10px] text-red-400 mt-1">Sử dụng Camera</p>
                <input
                  type="file"
                  className="hidden"
                  accept="image/jpeg, image/png, image/webp"
                  capture="environment" /* Kích hoạt camera sau */
                  onChange={handleFileChange}
                />
              </label>

              {/* Nút Tải Ảnh Lên (Mở thư viện ảnh) */}
              <label className="flex flex-col items-center justify-center h-40 bg-slate-50 hover:bg-slate-100 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer transition-colors">
                <div className="bg-slate-200 p-3 rounded-full mb-3 text-slate-600 shadow-sm">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm text-slate-700 font-bold">Tải ảnh lên</p>
                <p className="text-[10px] text-slate-400 mt-1">Từ Thư viện</p>
                <input
                  type="file"
                  className="hidden"
                  accept="image/jpeg, image/png, image/webp"
                  onChange={handleFileChange}
                />
              </label>
            </div>
          ) : (
            <div className="relative">
              <img
                src={preview}
                alt="Vé số"
                className="w-full h-56 object-cover"
              />
              <button
                onClick={handleReset}
                className="absolute top-3 right-3 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 backdrop-blur-sm shadow-lg transition-all"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Nút Thực Hiện Quét */}
        {preview && !result && !loading && (
          <button
            onClick={handleScan}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-4 rounded-xl shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <Ticket className="w-5 h-5" /> Quét & Dò Kết Quả Ngay
          </button>
        )}

        {/* Trạng thái Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <Loader2 className="w-10 h-10 text-red-500 animate-spin" />
            <p className="text-sm font-bold text-slate-600 animate-pulse">
              AI đang phân tích và dò kết quả...
            </p>
          </div>
        )}

        {/* Cảnh báo Lỗi */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl flex items-start gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div className="text-sm text-red-800">
              <p className="font-bold">Lỗi quét ảnh</p>
              <p className="mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Hiển thị Kết quả */}
        {result && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* THÔNG BÁO TRÚNG / TRẬT */}
            {result.result?.is_winning ? (
              <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-6 rounded-2xl text-white shadow-lg shadow-emerald-500/30 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                  <Ticket className="w-24 h-24 transform rotate-12" />
                </div>
                <CheckCircle className="w-14 h-14 mx-auto mb-3 text-emerald-100 relative z-10" />
                <h2 className="text-2xl font-extrabold uppercase tracking-wide relative z-10">
                  Xin chúc mừng!
                </h2>
                <p className="text-emerald-50 mt-1 font-medium relative z-10">
                  {result.result.prize_name}
                </p>
                <div className="mt-5 bg-white/20 backdrop-blur-md rounded-xl py-3 px-6 inline-block border border-white/40 shadow-sm relative z-10">
                  <span className="text-3xl font-black tracking-tight">
                    {formatMoney(result.result.prize_value)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="bg-slate-200 p-6 rounded-2xl text-slate-600 text-center border border-slate-300 shadow-sm">
                <XCircle className="w-12 h-12 mx-auto mb-3 text-slate-400" />
                <h2 className="text-xl font-bold uppercase tracking-wide text-slate-700">
                  Rất tiếc, vé trật
                </h2>
                <p className="text-sm mt-1 text-slate-500">
                  Chúc bạn may mắn lần sau!
                </p>
              </div>
            )}

            {/* THÔNG TIN VÉ ĐÃ TRÍCH XUẤT */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4 relative">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
                Dữ liệu AI trích xuất
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <MapPin className="w-4 h-4" />
                    <span className="text-xs font-medium">Đài mở thưởng</span>
                  </div>
                  <p className="font-bold text-slate-800 text-sm">
                    {result.extracted.province || "Không rõ"}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs font-medium">Ngày quay</span>
                  </div>
                  <p className="font-bold text-slate-800 text-sm">
                    {result.extracted.draw_date
                      ? new Date(result.extracted.draw_date).toLocaleDateString(
                          "vi-VN",
                        )
                      : "Không rõ"}
                  </p>
                </div>
              </div>

              <div className="pt-3">
                <span className="text-xs text-slate-500 block mb-2 font-medium">
                  Dãy số dự thưởng
                </span>
                <div className="flex gap-2">
                  {result.extracted.ticket_number?.split("").map((num, i) => (
                    <div
                      key={i}
                      className="flex-1 aspect-square bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center text-2xl font-black text-red-600 shadow-inner"
                    >
                      {num}
                    </div>
                  )) || (
                    <div className="text-sm text-slate-400 italic">
                      Không đọc được số
                    </div>
                  )}
                </div>
              </div>

              {/* Lời nhắn / Cảnh báo từ backend */}
              {result.message && (
                <div className="mt-4 bg-blue-50/50 text-blue-800 text-xs p-3.5 rounded-xl flex items-start gap-2.5 border border-blue-100">
                  <AlertCircle className="w-4 h-4 shrink-0 text-blue-500" />
                  <p className="leading-relaxed">{result.message}</p>
                </div>
              )}
            </div>

            <button
              onClick={handleReset}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-[0.98] mt-6"
            >
              <RefreshCw className="w-5 h-5" /> Quét vé khác
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
