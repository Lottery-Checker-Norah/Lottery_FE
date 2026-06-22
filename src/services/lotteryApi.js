const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000').replace(/\/$/, '');

const readErrorMessage = async (response, fallbackMessage) => {
  try {
    const data = await response.json();
    return data.detail || fallbackMessage;
  } catch {
    return fallbackMessage;
  }
};

const requestJson = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(await readErrorMessage(response, 'Đã xảy ra lỗi khi gọi backend.'));
  }

  return response.json();
};

export const fetchLotteryBoard = async (dateStr) => {
  const results = await requestJson(`/api/lottery/results?date=${dateStr}`);
  return { results, resolvedDate: dateStr };
};

export const checkLotteryByOcr = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  return requestJson('/api/lottery/check-ocr', {
    method: 'POST',
    body: formData,
  });
};

export const checkLotteryByManual = async ({ province, draw_date, ticket_number }) =>
  requestJson('/api/lottery/check-manual', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ province, draw_date, ticket_number }),
  });