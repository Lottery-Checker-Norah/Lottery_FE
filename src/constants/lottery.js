export const PROVINCES = [
  'An Giang',
  'Bạc Liêu',
  'Bến Tre',
  'Bình Dương',
  'Bình Phước',
  'Bình Thuận',
  'Cà Mau',
  'Cần Thơ',
  'Đà Lạt',
  'Đồng Nai',
  'Đồng Tháp',
  'Hậu Giang',
  'Kiên Giang',
  'Long An',
  'Sóc Trăng',
  'Tây Ninh',
  'Tiền Giang',
  'TP. HCM',
  'Trà Vinh',
  'Vĩnh Long',
  'Vũng Tàu',
].sort();

export const PRIZE_ROWS_CONFIG = [
  { key: 'g8', label: 'Giải tám', isRed: true, fontSize: 'text-2xl font-black' },
  { key: 'g7', label: 'Giải bảy', isRed: false, fontSize: 'text-base font-bold' },
  { key: 'g6', label: 'Giải sáu', isRed: false, fontSize: 'text-base font-bold', isStacked: true },
  { key: 'g5', label: 'Giải năm', isRed: false, fontSize: 'text-base font-bold' },
  { key: 'g4', label: 'Giải tư', isRed: false, fontSize: 'text-sm font-semibold', isStacked: true },
  { key: 'g3', label: 'Giải ba', isRed: false, fontSize: 'text-base font-bold', isStacked: true },
  { key: 'g2', label: 'Giải nhì', isRed: false, fontSize: 'text-base font-bold' },
  { key: 'g1', label: 'Giải nhất', isRed: false, fontSize: 'text-base font-bold' },
  { key: 'g_special', label: 'Giải Đặc Biệt', isRed: true, fontSize: 'text-2xl font-extrabold tracking-wider' },
];

export const getVietnamDateString = (offsetDays = 0) => {
  const d = new Date();
  const utc = d.getTime() + d.getTimezoneOffset() * 60000;
  const vnTime = new Date(utc + 3600000 * 7);

  if (offsetDays !== 0) {
    vnTime.setDate(vnTime.getDate() + offsetDays);
  }

  const year = vnTime.getFullYear();
  const month = String(vnTime.getMonth() + 1).padStart(2, '0');
  const day = String(vnTime.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const formatMoney = (amount) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

export const formatDateDisplay = (dateStr) => {
  if (!dateStr) return '';

  const parts = dateStr.split('-');
  if (parts.length === 3) {
    if (parts[0].length === 4) return `${parts[2]}/${parts[1]}/${parts[0]}`;
    return `${parts[0]}/${parts[1]}/${parts[2]}`;
  }

  return dateStr;
};

export const getVietnameseDayOfWeek = (dateStr) => {
  if (!dateStr) return '';

  const days = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
  return days[new Date(dateStr).getDay()];
};

export const getProvinceCode = (provinceName, idx) => {
  const clean = provinceName.replace(/[\s.]/g, '').toUpperCase();
  return `XS${clean} - ${idx + 1}D${idx + 2}`;
};