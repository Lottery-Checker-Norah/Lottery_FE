export default function HeroBanner({ show }) {
  if (!show) return null;

  return (
    <div className="bg-red-600 px-4 py-6 text-center text-white relative overflow-hidden shadow-inner">
      <div
        className="absolute top-0 left-0 w-full h-full opacity-10"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")',
        }}
      />
      <h2 className="text-2xl font-black mb-1 relative z-10">Dò Vé Số Nhanh Chóng</h2>
      <p className="text-red-100 text-sm relative z-10">Kiểm tra trúng thưởng tự động bằng AI & Nhập thủ công</p>
    </div>
  );
}