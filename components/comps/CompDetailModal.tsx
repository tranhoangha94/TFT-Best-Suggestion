"use client";

import React, { useState } from 'react';
import { MetaComp } from '@/types';
import { HexBoard } from '@/components/board/HexBoard';
import { getChampionById } from '@/data/champions';
import { getItemById } from '@/data/items';
import { getTraitById } from '@/data/traits';
import { getAugmentById } from '@/data/augments';
import { AssetIcon } from '@/components/ui/AssetIcon';
import { X, Trophy, Shield, Zap, Sparkles, AlertCircle, ArrowUpRight, ChevronRight, CheckCircle2, Crosshair, HelpCircle } from 'lucide-react';

interface CompDetailModalProps {
  comp: MetaComp;
  onClose: () => void;
  onAskAICoach: (compName: string) => void;
}

export const CompDetailModal: React.FC<CompDetailModalProps> = ({ comp, onClose, onAskAICoach }) => {
  const [activeTab, setActiveTab] = useState<'hex' | 'items' | 'augments' | 'stages' | 'counters'>('hex');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Top Header */}
        <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="px-2.5 py-0.5 rounded text-xs font-black bg-amber-500 text-slate-950">
                TIER {comp.tier}
              </span>
              <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40">
                {comp.playstyle}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {comp.patchVersion}
              </span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
              {comp.name}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">{comp.subtitle}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Summary Bar */}
        <div className="px-5 py-3 bg-slate-950/60 border-b border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center shrink-0">
          <div className="p-2 bg-slate-900/80 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-medium uppercase block">Vị Trí Trung Bình</span>
            <span className="text-lg font-black text-amber-400 font-mono">#{comp.stats.avgPlacement}</span>
          </div>
          <div className="p-2 bg-slate-900/80 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-medium uppercase block">Tỷ Lệ Top 4</span>
            <span className="text-lg font-black text-emerald-400 font-mono">{comp.stats.top4Rate}%</span>
          </div>
          <div className="p-2 bg-slate-900/80 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-medium uppercase block">Tỷ Lệ Thắng</span>
            <span className="text-lg font-black text-amber-300 font-mono">{comp.stats.winRate}%</span>
          </div>
          <div className="p-2 bg-slate-900/80 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-medium uppercase block">Tỷ Lệ Chọn</span>
            <span className="text-lg font-black text-blue-400 font-mono">{comp.stats.pickRate}</span>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="px-5 py-2.5 bg-slate-950/90 border-b border-slate-800 flex items-center gap-2 overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveTab('hex')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'hex'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            ♟️ Sơ Đồ Vị Trí Ô Hex (4x7)
          </button>

          <button
            onClick={() => setActiveTab('items')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'items'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            ⚔️ Trang Bị BiS & Tộc Hệ
          </button>

          <button
            onClick={() => setActiveTab('augments')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'augments'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            🔮 Lõi Hextech Công Nghệ
          </button>

          <button
            onClick={() => setActiveTab('stages')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'stages'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            📈 Lộ Trình Lên Cấp & Xoay Bài
          </button>

          <button
            onClick={() => setActiveTab('counters')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'counters'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            🛡️ Khắc Chế & Soi Bài
          </button>
        </div>

        {/* Modal Scrollable Content Area */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1">
          {/* TAB 1: HEX BOARD POSITIONING */}
          {activeTab === 'hex' && (
            <div className="space-y-5 animate-fadeIn">
              {/* Hex Board Component */}
              <HexBoard positions={comp.positions} readOnly={true} />

              {/* Positioning Strategy Tips */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Crosshair className="w-4 h-4" /> Mẹo Nhìn Sân & Xếp Vị Trí Chuẩn
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {comp.positioningTips.map((tip, idx) => (
                    <div key={idx} className="p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs">
                      <div className="font-bold text-slate-200 mb-1">{tip.title}</div>
                      <p className="text-slate-400 leading-relaxed">{tip.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BIS ITEMS & TRAITS */}
          {activeTab === 'items' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Carousel Priority */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-400 mb-2">
                  Thứ Tự Ưu Tiên Nhặt Đồ Đi Chợ (Carousel Priority)
                </h4>
                <div className="flex items-center gap-3 overflow-x-auto py-2">
                  {comp.componentPriority.map((itemCompId, i) => {
                    const itemComp = getItemById(itemCompId);
                    if (!itemComp) return null;
                    return (
                      <React.Fragment key={i}>
                        <div className="flex items-center gap-2 p-2 bg-slate-900 rounded-lg border border-slate-800 shrink-0">
                          <AssetIcon src={itemComp.icon} alt={itemComp.name} size={24} />
                          <div>
                            <div className="text-xs font-bold text-slate-200">{itemComp.name}</div>
                            <div className="text-[10px] text-slate-400">{itemComp.stats}</div>
                          </div>
                        </div>
                        {i < comp.componentPriority.length - 1 && (
                          <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              {/* Champions BiS Itemization Grid */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                  Trang Bị Khuyên Dùng Cho Từng Tướng
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {comp.positions.map((pos, idx) => {
                    const champ = getChampionById(pos.championId);
                    if (!champ) return null;
                    return (
                      <div
                        key={idx}
                        className={`p-4 bg-slate-950/80 rounded-xl border ${
                          pos.isMainCarry
                            ? 'border-red-500/50 bg-red-950/10'
                            : pos.isMainTank
                            ? 'border-blue-500/50 bg-blue-950/10'
                            : 'border-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-12 h-12 rounded-full border-2 border-amber-400 overflow-hidden shrink-0">
                            <img src={champ.avatar} alt={champ.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-white text-sm">{champ.name}</span>
                              <span className="text-xs text-amber-400 font-bold">★{pos.starLevel}</span>
                              {pos.isMainCarry && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-red-600 text-white">
                                  CARRY CHÍNH
                                </span>
                              )}
                              {pos.isMainTank && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-blue-600 text-white">
                                  TANK CHÍNH
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-400">{champ.role}</span>
                          </div>
                        </div>

                        {/* Equipped Items List */}
                        <div className="space-y-1.5">
                          {pos.items.map((itemId, i) => {
                            const item = getItemById(itemId);
                            if (!item) return null;
                            return (
                              <div key={i} className="flex items-center gap-2 p-1.5 bg-slate-900 rounded-lg border border-slate-800 text-xs">
                                <AssetIcon src={item.icon} alt={item.name} size={20} />
                                <div className="flex-1">
                                  <div className="font-bold text-amber-200">{item.name}</div>
                                  <div className="text-[10px] text-slate-400">{item.description}</div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Active Traits Breakdown */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                  Chi Tiết Tộc Hệ Kích Hoạt
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {comp.activeTraits.map((t, idx) => {
                    const trait = getTraitById(t.traitId);
                    if (!trait) return null;
                    return (
                      <div key={idx} className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                        <div className="flex items-center gap-2 mb-1.5">
                          <AssetIcon src={trait.icon} alt={trait.name} size={20} />
                          <span className="font-bold text-white text-sm">{trait.name}</span>
                          <span className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black text-xs">
                            {t.count} Active
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">{trait.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: HEXTECH AUGMENTS */}
          {activeTab === 'augments' && (
            <div className="space-y-5 animate-fadeIn">
              <p className="text-xs text-slate-400">
                Lõi Công Nghệ (Hextech Augments) giúp tối ưu hóa lượng vàng, kinh nghiệm và chỉ số chiến đấu cho đội hình.
              </p>

              {/* Silver Augments */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-slate-400 inline-block"></span> Lõi Bạc (Silver)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {comp.augments.silver.map((augId, i) => {
                    const aug = getAugmentById(augId);
                    return (
                      <div key={i} className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-xs">
                        <div className="font-bold text-slate-200 flex items-center gap-1.5 mb-1">
                          <span>{aug?.icon || '🪙'}</span>
                          <span>{aug?.name || augId}</span>
                        </div>
                        <p className="text-slate-400 text-[11px]">{aug?.description || 'Tăng cường sức mạnh tổng thể.'}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Gold Augments */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-amber-400 inline-block"></span> Lõi Vàng (Gold)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {comp.augments.gold.map((augId, i) => {
                    const aug = getAugmentById(augId);
                    return (
                      <div key={i} className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-xs">
                        <div className="font-bold text-amber-300 flex items-center gap-1.5 mb-1">
                          <span>{aug?.icon || '💰'}</span>
                          <span>{aug?.name || augId}</span>
                        </div>
                        <p className="text-slate-400 text-[11px]">{aug?.description || 'Tăng cường sức mạnh vượt trội.'}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Prismatic Augments */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-extrabold text-purple-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-purple-400 inline-block"></span> Lõi Kim Cương (Prismatic)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {comp.augments.prismatic.map((augId, i) => {
                    const aug = getAugmentById(augId);
                    return (
                      <div key={i} className="p-3 bg-slate-900 rounded-lg border border-purple-500/30 text-xs">
                        <div className="font-bold text-purple-300 flex items-center gap-1.5 mb-1">
                          <span>{aug?.icon || '⭐'}</span>
                          <span>{aug?.name || augId}</span>
                        </div>
                        <p className="text-slate-400 text-[11px]">{aug?.description || 'Lõi tối thượng gánh game.'}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: LEVELING ROADMAP */}
          {activeTab === 'stages' && (
            <div className="space-y-4 animate-fadeIn">
              {comp.levelingRoadmap.map((stage, idx) => (
                <div key={idx} className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="font-black text-amber-400 text-sm">{stage.stage}</span>
                    <span className="text-xs font-bold text-white">{stage.title}</span>
                  </div>

                  <p className="text-xs text-slate-300">
                    <span className="font-semibold text-amber-300">Khung bài tóm tắt:</span> {stage.boardOverview}
                  </p>

                  <div className="text-xs text-slate-400">
                    <span className="font-semibold text-slate-200">Hành động vàng & xoay bài:</span> {stage.actionPlan}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: COUNTERS & MATCHUPS */}
          {activeTab === 'counters' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn">
              {/* Beats */}
              <div className="p-4 bg-emerald-950/10 border border-emerald-500/30 rounded-xl space-y-2">
                <h4 className="text-xs font-black uppercase text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Khắc Chế / Áp Đảo
                </h4>
                <p className="text-xs text-slate-400">Đội hình này giành ưu thế lớn khi gặp các bài sau:</p>
                <ul className="space-y-1 text-xs text-slate-200 list-disc list-inside">
                  {comp.counters.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="p-4 bg-red-950/10 border border-red-500/30 rounded-xl space-y-2">
                <h4 className="text-xs font-black uppercase text-red-400 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" /> E Ngại / Dễ Bị Bắt Bài
                </h4>
                <p className="text-xs text-slate-400">Cần cẩn trọng khi đối đầu với các bài sau:</p>
                <ul className="space-y-1 text-xs text-slate-200 list-disc list-inside">
                  {comp.weaknesses.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Sticky Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between shrink-0">
          <button
            onClick={() => onAskAICoach(comp.name)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Hỏi Trợ Lý AI Lời Khuyên Bài Này</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
