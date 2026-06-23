import { useMemo, useState } from 'react';
import StatsTabs from './LotteryStats/StatsTabs';
import AnalyticsTab from './LotteryStats/AnalyticsTab';
import GeneratorTab from './LotteryStats/GeneratorTab';
import DreamsTab from './LotteryStats/DreamsTab';
import {
  DREAM_DICTIONARY,
  HOT_NUMBERS,
  COLD_NUMBERS,
  HEADS_FREQUENCY,
} from './LotteryStats/data';

export default function LotteryStats() {
  const [activeSubTab, setActiveSubTab] = useState('analytics');
  const [isSpinning, setIsSpinning] = useState(false);
  const [luckyTicket, setLuckyTicket] = useState([]);
  const [luckyType, setLuckyType] = useState('ticket');
  const [dreamSearch, setDreamSearch] = useState('');

  const handleGenerateLuckyNumbers = () => {
    setIsSpinning(true);
    setLuckyTicket([]);

    setTimeout(() => {
      const generated = [];
      const length = luckyType === 'ticket' ? 6 : 2;
      for (let i = 0; i < length; i++) {
        generated.push(Math.floor(Math.random() * 10).toString());
      }
      setLuckyTicket(generated);
      setIsSpinning(false);
    }, 1200);
  };

  const filteredDreams = useMemo(() => {
    if (!dreamSearch.trim()) return [];
    const query = dreamSearch.toLowerCase().trim();
    return DREAM_DICTIONARY.filter(item => 
      item.keywords.some(keyword => keyword.includes(query))
    );
  }, [dreamSearch]);

  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
      <div className="p-5">
        <StatsTabs activeSubTab={activeSubTab} onChange={setActiveSubTab} />

        {activeSubTab === 'analytics' && (
          <AnalyticsTab
            hotNumbers={HOT_NUMBERS}
            coldNumbers={COLD_NUMBERS}
            headsFrequency={HEADS_FREQUENCY}
          />
        )}

        {activeSubTab === 'generator' && (
          <GeneratorTab
            isSpinning={isSpinning}
            luckyTicket={luckyTicket}
            luckyType={luckyType}
            onTypeChange={setLuckyType}
            onGenerate={handleGenerateLuckyNumbers}
            onResetTicket={() => setLuckyTicket([])}
          />
        )}

        {activeSubTab === 'dreams' && (
          <DreamsTab
            dreamSearch={dreamSearch}
            dreamDictionary={DREAM_DICTIONARY}
            onSearchChange={setDreamSearch}
            filteredDreams={filteredDreams}
          />
        )}

      </div>
    </div>
  );
}