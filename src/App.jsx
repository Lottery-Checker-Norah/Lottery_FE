import { useEffect, useState } from 'react';
import { PROVINCES, getVietnamDateString } from './constants/lottery';
import { fetchLotteryBoard, checkLotteryByManual, checkLotteryByOcr } from './services/lotteryApi';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import TabSwitcher from './components/TabSwitcher';
import AiScannerSection from './components/AiScannerSection';
import ManualCheckerSection from './components/ManualCheckerSection';
import LoadingState from './components/LoadingState';
import ErrorAlert from './components/ErrorAlert';
import ResultSummary from './components/ResultSummary';
import LotteryBoard from './components/LotteryBoard';
import LotteryStats from './components/LotteryStats';

export default function App() {
  const [activeTab, setActiveTab] = useState('ai');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [manualTicket, setManualTicket] = useState('');
  const [manualProvince, setManualProvince] = useState(PROVINCES[17]);
  const [manualDate, setManualDate] = useState(getVietnamDateString());
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [boardResults, setBoardResults] = useState([]);
  const [boardDate, setBoardDate] = useState(getVietnamDateString());
  const [loadingBoard, setLoadingBoard] = useState(false);

  const loadTraditionalBoard = async (dateStr) => {
    setLoadingBoard(true);
    setBoardDate(dateStr);

    try {
      const { results, resolvedDate } = await fetchLotteryBoard(dateStr);
      setBoardResults(results);
      setBoardDate(resolvedDate);
    } catch (fetchError) {
      console.error('Không thể tải bảng kết quả chi tiết:', fetchError);
      setBoardResults([]);
    } finally {
      setLoadingBoard(false);
    }
  };

  useEffect(() => {
    const id = setTimeout(() => loadTraditionalBoard(getVietnamDateString()), 0);
    return () => clearTimeout(id);
  }, []);

  const handleFileChange = (selectedFile) => {
    if (!selectedFile) return;

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError(null);
  };

  const handleScan = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await checkLotteryByOcr(file);
      setResult(data);

      if (data.extracted?.draw_date) {
        loadTraditionalBoard(data.extracted.draw_date);
      }
    } catch (scanError) {
      setError(scanError.message);
    } finally {
      setLoading(false);
    }
  };

  const handleManualCheck = async (event) => {
    event.preventDefault();

    if (manualTicket.length < 5) {
      setError('Vui lòng nhập tối thiểu 5 chữ số vé.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await checkLotteryByManual({
        province: manualProvince,
        draw_date: manualDate,
        ticket_number: manualTicket,
      });

      setResult({
        status: 'complete',
        extracted: {
          province: data.province,
          draw_date: data.draw_date,
          ticket_number: data.ticket_number,
        },
        result: data,
        message: 'Tra cứu kết quả thủ công thành công từ hệ thống.',
      });

      loadTraditionalBoard(data.draw_date);
    } catch (checkError) {
      setError(checkError.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    setManualTicket('');
    loadTraditionalBoard(getVietnamDateString());
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-800 font-sans pb-16 selection:bg-primary-200">
      <Header />
      <HeroBanner show={!result} />

      <main className={`max-w-3xl mx-auto px-4 relative z-10 space-y-6 ${result ? 'pt-6' : '-mt-6'}`}>
        {!result && (
          <TabSwitcher
            activeTab={activeTab}
            onChangeTab={(tab) => {
              setActiveTab(tab);
              setError(null);
            }}
          />
        )}

        {!result && activeTab === 'ai' && (
          <AiScannerSection preview={preview} loading={loading} onFileChange={handleFileChange} onScan={handleScan} onReset={handleReset} />
        )}

        {!result && activeTab === 'manual' && (
          <ManualCheckerSection
            provinces={PROVINCES}
            manualTicket={manualTicket}
            manualProvince={manualProvince}
            manualDate={manualDate}
            loading={loading}
            onTicketChange={setManualTicket}
            onProvinceChange={setManualProvince}
            onDateChange={setManualDate}
            onSubmit={handleManualCheck}
          />
        )}

        {loading && <LoadingState />}
        {error && <ErrorAlert message={error} />}
        {result && <ResultSummary result={result} onReset={handleReset} />}
        <LotteryBoard boardResults={boardResults} boardDate={boardDate} loadingBoard={loadingBoard} />
        <LotteryStats />
      </main>
    </div>
  );
}