"use client";

import React from 'react';
import { MetaComp } from '@/types';
import { getChampionById } from '@/data/champions';
import { getItemById } from '@/data/items';
import { getTraitById } from '@/data/traits';
import { AssetIcon } from '@/components/ui/AssetIcon';
import { Trophy, TrendingUp, TrendingDown, Minus, ArrowRight, Shield, Zap, Sparkles } from 'lucide-react';

interface CompCardProps {
  comp: MetaComp;
  onSelectComp: (comp: MetaComp) => void;
}

export const CompCard: React.FC<CompCardProps> = ({ comp, onSelectComp }) => {
  // Get tier color class
  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'S+':
        return 'bg-gradient-to-r from-red-600 to-amber-500 text-white font-black shadow-red-500/20';
      case 'S':
        return 'bg-amber-500 text-slate-950 font-extrabold';
      case 'A+':
        return 'bg-purple-600 text-white font-bold';
      case 'A':
        return 'bg-blue-600 text-white font-bold';
      default:
        return 'bg-slate-700 text-slate-200';
    }
  };

  return (
    <div
      onClick={() => onSelectComp(comp)}
      className="group relative bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-5 shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden"
    >
      {/* Background Subtle Gradient Glow */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all"></div>

      <div>
        {/* Top Meta Info Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Tier Badge */}
            <span className={`px-2.5 py-1 rounded-lg text-xs tracking-wider shadow-md ${getTierColor(comp.tier)}`}>
              TIER {comp.tier}
            </span>

            {/* Playstyle Badge */}
            <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-amber-300 border border-slate-700">
              {comp.playstyle}
            </span>

            {/* Difficulty Badge */}
            <span className="px-2 py-0.5 rounded text-[11px] text-slate-400 bg-slate-950 border border-slate-800">
              Độ khó: {comp.difficulty}
            </span>
          </div>

          {/* Average Place Badge */}
          <div className="text-right shrink-0">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
              Vị trí TB
            </div>
            <div className="text-base font-extrabold text-amber-400 font-mono">
              #{comp.stats.avgPlacement}
            </div>
          </div>
        </div>

        {/* Comp Title & Subtitle */}
        <div className="mb-4">
          <h3 className="text-lg font-extrabold text-white group-hover:text-amber-300 transition-colors flex items-center gap-2">
            {comp.name}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{comp.subtitle}</p>
        </div>

        {/* Stats Grid Bar */}
        <div className="grid grid-cols-3 gap-2 p-2.5 bg-slate-950/80 rounded-xl border border-slate-800/80 mb-4 text-center">
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">Tỷ lệ Top 4</span>
            <span className="text-sm font-bold text-emerald-400 font-mono">{comp.stats.top4Rate}%</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">Tỷ lệ Thắng</span>
            <span className="text-sm font-bold text-amber-400 font-mono">{comp.stats.winRate}%</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">Tỷ lệ Chọn</span>
            <span className="text-sm font-bold text-blue-400 font-mono">{comp.stats.pickRate}</span>
          </div>
        </div>

        {/* Core Champions Preview with Item Icons */}
        <div className="mb-4">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
            Tướng Cốt Lõi & Trang Bị BiS:
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            {comp.positions.map((pos, idx) => {
              const champ = getChampionById(pos.championId);
              if (!champ) return null;

              return (
                <div key={idx} className="relative flex flex-col items-center">
                  <div
                    className={`relative w-10 h-10 rounded-full border-2 overflow-hidden shadow-md ${
                      pos.isMainCarry
                        ? 'border-red-500 ring-2 ring-red-500/30'
                        : pos.isMainTank
                        ? 'border-blue-500 ring-2 ring-blue-500/30'
                        : 'border-slate-700'
                    }`}
                  >
                    <img src={champ.avatar} alt={champ.name} className="w-full h-full object-cover" />
                    {pos.starLevel > 1 && (
                      <span className="absolute top-0 right-0 bg-slate-950/90 text-amber-300 text-[9px] font-extrabold px-1 leading-none rounded-bl">
                        ★{pos.starLevel}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-medium text-slate-300 truncate max-w-[46px] mt-0.5">
                    {champ.name}
                  </span>

                  {/* Equipped Items Bar */}
                  {pos.items && pos.items.length > 0 && (
                    <div className="flex gap-0.5 mt-0.5">
                      {pos.items.map((itemId, i) => {
                        const item = getItemById(itemId);
                        return item ? (
                          <span
                            key={i}
                            title={item.name}
                            className="w-3.5 h-3.5 bg-slate-950 border border-amber-400/80 rounded flex items-center justify-center overflow-hidden"
                          >
                            <AssetIcon src={item.icon} alt={item.name} size={12} />
                          </span>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Traits Preview */}
        <div className="mb-4">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
            Tộc Hệ Kích Hoạt:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {comp.activeTraits.map((t, idx) => {
              const trait = getTraitById(t.traitId);
              if (!trait) return null;
              return (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-950 border border-slate-800 text-slate-300"
                >
                  <AssetIcon src={trait.icon} alt={trait.name} size={14} />
                  <span className="font-bold text-amber-300">{t.count}</span>
                  <span>{trait.name}</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Carousel Component Priority */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80 text-xs">
          <span className="text-slate-400 text-[11px]">Ưu tiên đi chợ:</span>
          <div className="flex items-center gap-1">
            {comp.componentPriority.slice(0, 5).map((compData, i) => {
              const itemComp = getItemById(compData);
              return itemComp ? (
                <span key={i} title={itemComp.name} className="p-1 bg-slate-950 border border-slate-800 rounded overflow-hidden inline-flex">
                  <AssetIcon src={itemComp.icon} alt={itemComp.name} size={16} />
                </span>
              ) : null;
            })}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-amber-400 group-hover:text-amber-300">
        <span>Xem Ô Hex & Lộ Trình Chi Tiết</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  );
};
