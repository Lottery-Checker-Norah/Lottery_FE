export default function HeroBanner({ show }) {
  if (!show) return null;

  return (
    <div className="bg-gradient-to-r from-primary-500 to-primary-400 px-4 py-8 text-center text-white relative overflow-hidden shadow-lg rounded-b-3xl">
      <div
        className="absolute top-0 left-0 w-full h-full opacity-10"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")',
        }}
      />
      <h2 className="text-3xl font-black mb-2 relative z-10">Dò Vé Số Nhanh Chóng</h2>
      <p className="text-primary-50 text-base relative z-10 font-medium">Kiểm tra trúng thưởng tự động bằng AI & Nhập thủ công</p>
    </div>
  );
}