import React from 'react';
import { Sparkles, Search, Shield, Trophy, LayoutGrid, Hammer, Bot, Filter } from 'lucide-react';
import { TierType, PlaystyleType } from '../types';

interface NavbarProps {
  activeTab: 'meta' | 'builder' | 'items' | 'coach';
  setActiveTab: (tab: 'meta' | 'builder' | 'items' | 'coach') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedTier: TierType | 'ALL';
  setSelectedTier: (tier: TierType | 'ALL') => void;
  selectedPlaystyle: PlaystyleType | 'ALL';
  setSelectedPlaystyle: (playstyle: PlaystyleType | 'ALL') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  selectedTier,
  setSelectedTier,
  selectedPlaystyle,
  setSelectedPlaystyle,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/90 border-b border-slate-800 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* Top Branding Line */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Logo Badge */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-red-600 flex items-center justify-center text-slate-950 font-black text-xl shadow-md shadow-amber-500/20">
              ⚔️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-white">
                  ĐẤU TRƯỜNG CHÂN LÝ <span className="text-amber-400">META</span>
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  SET 13 - PATCH 14.24
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Top Đội Hình Cực Mạnh • Sơ Đồ Ô Hex • Trang Bị BiS • Lõi Hextech • Thống Kê Winrate
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('meta')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'meta'
                  ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Đội Hình Meta</span>
            </button>

            <button
              onClick={() => setActiveTab('builder')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'builder'
                  ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Tự Dựng Board</span>
            </button>

            <button
              onClick={() => setActiveTab('items')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'items'
                  ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Hammer className="w-4 h-4" />
              <span>Công Thức Đồ</span>
            </button>

            <button
              onClick={() => setActiveTab('coach')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all relative overflow-hidden group ${
                activeTab === 'coach'
                  ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white shadow-md shadow-purple-500/20'
                  : 'bg-purple-950/40 text-purple-300 hover:bg-purple-900/60 border border-purple-800/50'
              }`}
            >
              <Bot className="w-4 h-4 text-purple-300 group-hover:rotate-12 transition-transform" />
              <span>Trợ Lý AI Coach</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-300"></span>
              </span>
            </button>
          </nav>
        </div>

        {/* Filter Bar (Only visible when on Meta tab) */}
        {activeTab === 'meta' && (
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* Search Box */}
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Tìm tướng (Ambessa, Jinx...), Tộc/Hệ (Chinh Phục, Tái Chế)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-lg pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            {/* Tier Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1">
              <span className="text-slate-400 text-[11px] font-medium mr-1 flex items-center gap-1">
                <Filter className="w-3 h-3" /> Tier:
              </span>
              {(['ALL', 'S+', 'S', 'A+', 'A'] as const).map((tier) => (
                <button
                  key={tier}
                  onClick={() => setSelectedTier(tier)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                    selectedTier === tier
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {tier === 'ALL' ? 'Tất Cả Tier' : `Tier ${tier}`}
                </button>
              ))}
            </div>

            {/* Playstyle Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1">
              <span className="text-slate-400 text-[11px] font-medium mr-1">Lối Chơi:</span>
              {(['ALL', 'Fast 8', 'Fast 9', 'Reroll Lvl 6', 'Reroll Lvl 7'] as const).map((ps) => (
                <button
                  key={ps}
                  onClick={() => setSelectedPlaystyle(ps as any)}
                  className={`px-2 py-1 rounded-md text-[11px] font-medium transition-all ${
                    selectedPlaystyle === ps
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/50 font-bold'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {ps === 'ALL' ? 'Tất Cả' : ps}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
