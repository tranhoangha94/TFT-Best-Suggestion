"use client";

import React, { useState } from 'react';
import { HexPosition } from '@/types';
import { getChampionById } from '@/data/champions';
import { getItemById } from '@/data/items';
import { AssetIcon } from '@/components/ui/AssetIcon';
import { Sparkles, Info, Shield, Zap, Sword, Crown } from 'lucide-react';

interface HexBoardProps {
  positions: HexPosition[];
  onHexClick?: (row: number, col: number) => void;
  selectedRowCol?: { row: number; col: number } | null;
  readOnly?: boolean;
  className?: string;
}

export const HexBoard: React.FC<HexBoardProps> = ({
  positions,
  onHexClick,
  selectedRowCol,
  readOnly = true,
  className = '',
}) => {
  const [hoveredPos, setHoveredPos] = useState<HexPosition | null>(null);

  // Helper to find position by row & col
  const getPositionAt = (row: number, col: number) => {
    return positions.find((p) => p.row === row && p.col === col);
  };

  const rows = 4;
  const cols = 7;

  return (
    <div className={`relative w-full max-w-4xl mx-auto p-4 bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-md overflow-hidden ${className}`}>
      {/* Board Header / Watermark */}
      <div className="flex items-center justify-between mb-3 px-2 border-b border-slate-800/80 pb-2">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
          <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Sơ Đồ Vị Trí Ô Hex ĐTCL (4x7)
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Main Carry</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Main Tank</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Sub Carry</span>
        </div>
      </div>

      {/* Hex Grid Canvas Container */}
      <div className="relative w-full overflow-x-auto py-2 flex flex-col items-center justify-center min-h-[300px]">
        <div className="flex flex-col gap-1 sm:gap-2">
          {Array.from({ length: rows }).map((_, rowIndex) => {
            const isOddRow = rowIndex % 2 === 1;
            return (
              <div
                key={`row-${rowIndex}`}
                className={`flex gap-1.5 sm:gap-3 justify-center ${
                  isOddRow ? 'translate-x-4 sm:translate-x-7' : ''
                }`}
              >
                {Array.from({ length: cols }).map((_, colIndex) => {
                  const hexData = getPositionAt(rowIndex, colIndex);
                  const champion = hexData ? getChampionById(hexData.championId) : null;
                  const isSelected = selectedRowCol?.row === rowIndex && selectedRowCol?.col === colIndex;

                  return (
                    <div
                      key={`hex-${rowIndex}-${colIndex}`}
                      onClick={() => onHexClick && onHexClick(rowIndex, colIndex)}
                      onMouseEnter={() => hexData && setHoveredPos(hexData)}
                      onMouseLeave={() => setHoveredPos(null)}
                      className={`relative w-12 h-14 sm:w-16 sm:h-18 cursor-pointer transition-all duration-200 group flex items-center justify-center ${
                        readOnly && !champion ? 'opacity-40' : 'opacity-100'
                      }`}
                    >
                      {/* Polygon Hex Shape Background */}
                      <svg
                        viewBox="0 0 100 115"
                        className={`absolute inset-0 w-full h-full drop-shadow-md transition-all duration-200 ${
                          isSelected
                            ? 'stroke-amber-400 stroke-[5] fill-amber-950/40 scale-105 z-10'
                            : champion
                            ? hexData?.isMainCarry
                              ? 'stroke-red-500 stroke-[3.5] fill-slate-800'
                              : hexData?.isMainTank
                              ? 'stroke-blue-500 stroke-[3.5] fill-slate-800'
                              : hexData?.isSubCarry
                              ? 'stroke-amber-400 stroke-[3] fill-slate-800'
                              : 'stroke-amber-500/60 stroke-[2] fill-slate-800'
                            : 'stroke-slate-700/60 stroke-[1.5] fill-slate-900/60 hover:stroke-slate-500'
                        }`}
                      >
                        <polygon points="50 1, 98 28, 98 86, 50 114, 2 86, 2 28" />
                      </svg>

                      {/* Content inside Hex */}
                      {champion ? (
                        <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-1">
                          {/* Champion Avatar */}
                          <div className="relative w-8 h-8 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-slate-600 shadow-inner group-hover:scale-110 transition-transform">
                            <img
                              src={champion.avatar}
                              alt={champion.name}
                              className="w-full h-full object-cover"
                            />
                            {/* Star Badge */}
                            {hexData && hexData.starLevel > 1 && (
                              <div className="absolute top-0 right-0 bg-slate-950/90 text-amber-300 px-1 py-0.5 rounded-bl text-[9px] font-bold flex items-center leading-none">
                                {Array.from({ length: hexData.starLevel }).map((_, i) => (
                                  <span key={i}>★</span>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Champion Name */}
                          <span className="text-[9px] sm:text-[10px] font-semibold text-slate-200 truncate max-w-[42px] sm:max-w-[58px] leading-tight mt-0.5 drop-shadow">
                            {champion.name}
                          </span>

                          {/* Items equipped preview */}
                          {hexData?.items && hexData.items.length > 0 && (
                            <div className="absolute -bottom-1 flex gap-0.5 z-20">
                              {hexData.items.map((itemId, idx) => {
                                const item = getItemById(itemId);
                                return item ? (
                                  <span
                                    key={idx}
                                    title={item.name}
                                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-slate-950/95 border border-amber-400/80 rounded flex items-center justify-center overflow-hidden shadow-md"
                                  >
                                    <AssetIcon src={item.icon} alt={item.name} size={14} />
                                  </span>
                                ) : null;
                              })}
                            </div>
                          )}

                          {/* Role Tag Pill */}
                          {hexData?.isMainCarry && (
                            <span className="absolute -top-1 bg-red-600 text-white text-[8px] font-bold px-1 rounded-full shadow leading-none border border-red-400">
                              Carry
                            </span>
                          )}
                          {hexData?.isMainTank && (
                            <span className="absolute -top-1 bg-blue-600 text-white text-[8px] font-bold px-1 rounded-full shadow leading-none border border-blue-400">
                              Tank
                            </span>
                          )}
                        </div>
                      ) : (
                        <div className="text-[10px] text-slate-700 font-mono select-none">
                          {rowIndex},{colIndex}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Hovered Champion Detail Card Popup */}
      {hoveredPos && (
        <div className="mt-3 p-3 bg-slate-950/90 border border-slate-700/80 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-200 animate-fadeIn">
          {(() => {
            const champ = getChampionById(hoveredPos.championId);
            if (!champ) return null;
            return (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border-2 border-amber-400 overflow-hidden shrink-0">
                    <img src={champ.avatar} alt={champ.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-amber-300">{champ.name}</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 border border-slate-700">
                        {champ.cost} Vàng
                      </span>
                      <span className="text-amber-400 font-bold">
                        {'★'.repeat(hoveredPos.starLevel)}
                      </span>
                    </div>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      <span className="font-semibold text-slate-300">Kỹ năng:</span> {champ.skillName} - {champ.skillDescription}
                    </p>
                  </div>
                </div>

                {/* Items equipped */}
                {hoveredPos.items && hoveredPos.items.length > 0 && (
                  <div className="flex items-center gap-2 shrink-0 border-t sm:border-t-0 sm:border-l border-slate-800 pt-2 sm:pt-0 sm:pl-3">
                    <span className="text-slate-400 text-[11px] font-medium">Trang bị BiS:</span>
                    <div className="flex gap-1.5">
                      {hoveredPos.items.map((itemId, i) => {
                        const item = getItemById(itemId);
                        return item ? (
                          <div
                            key={i}
                            className="flex items-center gap-1 bg-slate-800/90 border border-amber-500/40 px-2 py-1 rounded text-[11px]"
                          >
                            <AssetIcon src={item.icon} alt={item.name} size={16} />
                            <span className="font-semibold text-amber-200">{item.name}</span>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
};
