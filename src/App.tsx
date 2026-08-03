import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { CompCard } from './components/CompCard';
import { CompDetailModal } from './components/CompDetailModal';
import { CustomBoardBuilder } from './components/CustomBoardBuilder';
import { ItemCheatSheet } from './components/ItemCheatSheet';
import { AICoachModal } from './components/AICoachModal';
import { META_COMPS } from './data/metaComps';
import { MetaComp, TierType, PlaystyleType } from './types';
import { Trophy, Sparkles, LayoutGrid, Hammer, Bot, Flame, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'meta' | 'builder' | 'items' | 'coach'>('meta');
  const [selectedComp, setSelectedComp] = useState<MetaComp | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTier, setSelectedTier] = useState<TierType | 'ALL'>('ALL');
  const [selectedPlaystyle, setSelectedPlaystyle] = useState<PlaystyleType | 'ALL'>('ALL');

  // AI Coach prefill prompt state
  const [coachPrefillQuestion, setCoachPrefillQuestion] = useState<string>('');

  // Filter comps
  const filteredComps = useMemo(() => {
    return META_COMPS.filter((comp) => {
      // Tier filter
      if (selectedTier !== 'ALL' && comp.tier !== selectedTier) {
        return false;
      }

      // Playstyle filter
      if (selectedPlaystyle !== 'ALL' && comp.playstyle !== selectedPlaystyle) {
        return false;
      }

      // Search query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchName = comp.name.toLowerCase().includes(q);
        const matchSub = comp.subtitle.toLowerCase().includes(q);
        const matchDesc = comp.description.toLowerCase().includes(q);
        const matchCore = comp.coreChampionIds.some((id) => id.toLowerCase().includes(q));
        const matchTraits = comp.activeTraits.some((t) => t.traitId.toLowerCase().includes(q));

        return matchName || matchSub || matchDesc || matchCore || matchTraits;
      }

      return true;
    });
  }, [selectedTier, selectedPlaystyle, searchQuery]);

  // Handler to open AI Coach with specific comp question
  const handleAskAICoachForComp = (compName: string) => {
    setCoachPrefillQuestion(`Tôi đang hướng tới chơi bài ${compName}. Hãy cho tôi lời khuyên về cách xoay bài, chọn lõi và tối ưu hóa vị trí đứng cho đội hình này.`);
    setSelectedComp(null);
    setActiveTab('coach');
  };

  // Handler to ask AI coach from Board Builder
  const handleAskAICoachFromBuilder = (description: string) => {
    setCoachPrefillQuestion(description);
    setActiveTab('coach');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950 flex flex-col antialiased">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedTier={selectedTier}
        setSelectedTier={setSelectedTier}
        selectedPlaystyle={selectedPlaystyle}
        setSelectedPlaystyle={setSelectedPlaystyle}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* TAB 1: META COMPS FEED */}
        {activeTab === 'meta' && (
          <div className="space-y-6">
            {/* Top Patch Banner */}
            <div className="p-5 bg-gradient-to-r from-amber-950/60 via-slate-900 to-orange-950/60 border border-amber-500/30 rounded-2xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 text-xl font-bold">
                  🔥
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                    CẬP NHẬT ĐỘI HÌNH META MỚI NHẤT SET 13 (PATCH 14.24)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Thống kê tỷ lệ thắng (Winrate %), Tỷ lệ Top 4 %, Sơ đồ sắp xếp ô Hex 28 vị trí & Lộ trình xoay bài qua từng vòng đấu.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-amber-300 font-bold bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/30 shrink-0">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Đã xác minh Dữ liệu Rank Thách Đấu</span>
              </div>
            </div>

            {/* Comps Grid */}
            {filteredComps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredComps.map((comp) => (
                  <CompCard
                    key={comp.id}
                    comp={comp}
                    onSelectComp={(c) => setSelectedComp(c)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3">
                <span className="text-4xl block">🔍</span>
                <h3 className="text-lg font-bold text-white">Không Tìm Thấy Đội Hình Phù Hợp</h3>
                <p className="text-xs text-slate-400">
                  Thử tìm kiếm với từ khóa khác hoặc bỏ lọc Tier/Lối chơi.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedTier('ALL');
                    setSelectedPlaystyle('ALL');
                  }}
                  className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl hover:bg-amber-400 transition-colors"
                >
                  Xóa Lọc & Hiển Thị Tất Cả
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CUSTOM 28-HEX BOARD BUILDER */}
        {activeTab === 'builder' && (
          <CustomBoardBuilder onAskAICoachWithBoard={handleAskAICoachFromBuilder} />
        )}

        {/* TAB 3: ITEM RECIPE CHEAT SHEET */}
        {activeTab === 'items' && <ItemCheatSheet />}

        {/* TAB 4: AI TFT COACH */}
        {activeTab === 'coach' && (
          <AICoachModal initialQuestion={coachPrefillQuestion} />
        )}
      </main>

      {/* Selected Comp Detailed Modal */}
      {selectedComp && (
        <CompDetailModal
          comp={selectedComp}
          onClose={() => setSelectedComp(null)}
          onAskAICoach={handleAskAICoachForComp}
        />
      )}

      {/* App Footer */}
      <footer className="w-full bg-slate-950 border-t border-slate-800/80 py-6 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-semibold text-slate-400">
            ĐẤU TRƯỜNG CHÂN LÝ META • CẨM NANG VỊ TRÍ Ô HEX & HUẤN LUYỆN VIÊN AI
          </p>
          <p className="mt-1">
            Dữ liệu được cập nhật liên tục theo Patch 14.24 • Phát triển bằng React, Tailwind CSS, Express & Gemini AI
          </p>
        </div>
      </footer>
    </div>
  );
}
