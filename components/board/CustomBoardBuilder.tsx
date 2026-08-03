"use client";

import React, { useState } from 'react';
import { HexPosition } from '@/types';
import { HexBoard } from '@/components/board/HexBoard';
import { TFT_CHAMPIONS } from '@/data/champions';
import { TFT_COMPLETED_ITEMS } from '@/data/items';
import { TFT_TRAITS, getTraitById } from '@/data/traits';
import { AssetIcon } from '@/components/ui/AssetIcon';
import { Sparkles, Trash2, Plus, X, RefreshCw, Layers, ShieldAlert, Bot } from 'lucide-react';

interface CustomBoardBuilderProps {
  onAskAICoachWithBoard: (boardDescription: string) => void;
}

export const CustomBoardBuilder: React.FC<CustomBoardBuilderProps> = ({ onAskAICoachWithBoard }) => {
  const [positions, setPositions] = useState<HexPosition[]>([]);
  const [selectedHex, setSelectedHex] = useState<{ row: number; col: number } | null>(null);
  const [boardName, setBoardName] = useState<string>('Đội Hình Của Tôi');

  // Add champion to selected hex
  const handleSelectChampion = (championId: string) => {
    if (!selectedHex) return;

    setPositions((prev) => {
      const filtered = prev.filter((p) => !(p.row === selectedHex.row && p.col === selectedHex.col));
      return [
        ...filtered,
        {
          row: selectedHex.row,
          col: selectedHex.col,
          championId,
          starLevel: 2,
          items: [],
        },
      ];
    });
  };

  // Remove champion from selected hex
  const handleRemoveChampion = () => {
    if (!selectedHex) return;
    setPositions((prev) => prev.filter((p) => !(p.row === selectedHex.row && p.col === selectedHex.col)));
  };

  // Change star level of champion
  const handleSetStarLevel = (starLevel: 1 | 2 | 3) => {
    if (!selectedHex) return;
    setPositions((prev) =>
      prev.map((p) => {
        if (p.row === selectedHex.row && p.col === selectedHex.col) {
          return { ...p, starLevel };
        }
        return p;
      })
    );
  };

  // Toggle item on selected champion
  const handleToggleItem = (itemId: string) => {
    if (!selectedHex) return;
    setPositions((prev) =>
      prev.map((p) => {
        if (p.row === selectedHex.row && p.col === selectedHex.col) {
          const currentItems = p.items || [];
          if (currentItems.includes(itemId)) {
            return { ...p, items: currentItems.filter((id) => id !== itemId) };
          } else if (currentItems.length < 3) {
            return { ...p, items: [...currentItems, itemId] };
          }
        }
        return p;
      })
    );
  };

  // Clear entire board
  const handleClearBoard = () => {
    setPositions([]);
    setSelectedHex(null);
  };

  // Calculate active traits
  const calculatedTraits = React.useMemo(() => {
    const traitCounts: Record<string, number> = {};

    positions.forEach((pos) => {
      const champ = TFT_CHAMPIONS.find((c) => c.id === pos.championId);
      if (champ) {
        champ.traits.forEach((traitId) => {
          traitCounts[traitId] = (traitCounts[traitId] || 0) + 1;
        });
      }
    });

    return Object.entries(traitCounts)
      .map(([traitId, count]) => {
        const trait = getTraitById(traitId);
        return { trait, count };
      })
      .filter((item): item is { trait: NonNullable<typeof item.trait>; count: number } => item.trait !== undefined)
      .sort((a, b) => b.count - a.count);
  }, [positions]);

  // Calculate total team gold cost
  const totalCost = React.useMemo(() => {
    return positions.reduce((sum, pos) => {
      const champ = TFT_CHAMPIONS.find((c) => c.id === pos.championId);
      if (!champ) return sum;
      const multiplier = pos.starLevel === 3 ? 9 : pos.starLevel === 2 ? 3 : 1;
      return sum + champ.cost * multiplier;
    }, 0);
  }, [positions]);

  // Get currently selected position
  const selectedPos = selectedHex
    ? positions.find((p) => p.row === selectedHex.row && p.col === selectedHex.col)
    : null;
  const selectedChamp = selectedPos ? TFT_CHAMPIONS.find((c) => c.id === selectedPos.championId) : null;

  // Format board description for AI Coach
  const handleConsultAI = () => {
    if (positions.length === 0) return;
    const unitsText = positions
      .map((p) => {
        const champ = TFT_CHAMPIONS.find((c) => c.id === p.championId);
        return `${champ?.name} (${p.starLevel} sao, items: ${p.items.join(', ') || 'không có'})`;
      })
      .join(', ');

    const traitsText = calculatedTraits.map((t) => `${t.count} ${t.trait.name}`).join(', ');

    const description = `Tôi vừa dựng đội hình gồm: ${unitsText}. Tộc hệ đang kích hoạt: ${traitsText}. Tổng giá trị bài: ${totalCost} vàng. Hãy phân tích xem đội hình này mạnh yếu ra sao và cho lời khuyên cải thiện.`;

    onAskAICoachWithBoard(description);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-900 border border-slate-800 rounded-2xl">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            ♟️ BỘ DỰNG ĐỘI HÌNH TRỰC QUAN (28 Ô HEX)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Nhấp vào ô Hex trên bàn cờ để đặt tướng, đeo trang bị và tự động tính toán Tộc Hệ kích hoạt!
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleClearBoard}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-colors"
          >
            <Trash2 className="w-4 h-4 text-red-400" />
            <span>Xóa Bàn Cờ</span>
          </button>

          <button
            onClick={handleConsultAI}
            disabled={positions.length === 0}
            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50 shadow-md shadow-purple-500/20"
          >
            <Bot className="w-4 h-4 text-purple-200" />
            <span>Phân Tích Bằng AI</span>
          </button>
        </div>
      </div>

      {/* Main Grid & Builder Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Interactive Hex Board Canvas */}
        <div className="lg:col-span-2 space-y-4">
          <HexBoard
            positions={positions}
            onHexClick={(row, col) => setSelectedHex({ row, col })}
            selectedRowCol={selectedHex}
            readOnly={false}
          />

          {/* Active Traits Panel */}
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4" /> Tộc Hệ Kích Hoạt Thực Tế ({calculatedTraits.length})
              </span>
              <span className="text-xs font-bold text-slate-300 font-mono">
                Tổng giá trị: <span className="text-amber-400">{totalCost} Vàng</span>
              </span>
            </div>

            {calculatedTraits.length === 0 ? (
              <p className="text-xs text-slate-500 italic">Chưa có tướng nào trên bàn cờ.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {calculatedTraits.map(({ trait, count }, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs"
                  >
                    <AssetIcon src={trait.icon} alt={trait.name} size={16} />
                    <span className="font-extrabold text-amber-300">{count}</span>
                    <span className="font-bold text-white">{trait.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Champion Selector / Inspector Panel */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-5">
          {selectedHex ? (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-extrabold text-amber-400 uppercase">
                  Đang Chọn Ô Hex: [{selectedHex.row}, {selectedHex.col}]
                </span>
                <button
                  onClick={() => setSelectedHex(null)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {selectedChamp ? (
                /* Champion Selected Inspector */
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-slate-950 rounded-xl border border-amber-500/40">
                    <div className="w-12 h-12 rounded-full border-2 border-amber-400 overflow-hidden shrink-0">
                      <img src={selectedChamp.avatar} alt={selectedChamp.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">{selectedChamp.name}</h4>
                      <span className="text-xs text-amber-400">{selectedChamp.cost} Vàng</span>
                    </div>
                  </div>

                  {/* Star Level Buttons */}
                  <div>
                    <span className="text-xs font-semibold text-slate-400 block mb-1.5">Số Sao Tướng:</span>
                    <div className="flex gap-2">
                      {[1, 2, 3].map((star) => (
                        <button
                          key={star}
                          onClick={() => handleSetStarLevel(star as any)}
                          className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            selectedPos?.starLevel === star
                              ? 'bg-amber-500 text-slate-950'
                              : 'bg-slate-950 text-slate-400 hover:bg-slate-800'
                          }`}
                        >
                          {'★'.repeat(star)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Items Equipment Selector */}
                  <div>
                    <span className="text-xs font-semibold text-slate-400 block mb-1.5">
                      Đeo Trang Bị (Tối đa 3 món):
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-1">
                      {TFT_COMPLETED_ITEMS.map((item) => {
                        const isEquipped = selectedPos?.items?.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            onClick={() => handleToggleItem(item.id)}
                            className={`flex items-center gap-1.5 p-2 rounded-lg text-[11px] text-left transition-all ${
                              isEquipped
                                ? 'bg-amber-500/20 text-amber-200 border border-amber-500/50 font-bold'
                                : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                            }`}
                          >
                            <AssetIcon src={item.icon} alt={item.name} size={16} />
                            <span className="truncate">{item.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Remove Unit Button */}
                  <button
                    onClick={handleRemoveChampion}
                    className="w-full py-2 bg-red-950/60 hover:bg-red-900/80 text-red-300 border border-red-800/60 rounded-xl text-xs font-bold transition-colors"
                  >
                    Gỡ Tướng Khỏi Ô Hex Này
                  </button>
                </div>
              ) : (
                /* Select Champion to Put on Hex */
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-slate-300 block">
                    Chọn Tướng Đặt Vào Ô [Row {selectedHex.row}, Col {selectedHex.col}]:
                  </span>
                  <div className="grid grid-cols-2 gap-2 max-h-80 overflow-y-auto pr-1">
                    {TFT_CHAMPIONS.map((champ) => (
                      <button
                        key={champ.id}
                        onClick={() => handleSelectChampion(champ.id)}
                        className="flex items-center gap-2 p-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left transition-all"
                      >
                        <div className="w-8 h-8 rounded-full border border-slate-700 overflow-hidden shrink-0">
                          <img src={champ.avatar} alt={champ.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="truncate">
                          <div className="text-xs font-bold text-white truncate">{champ.name}</div>
                          <div className="text-[10px] text-amber-400 font-medium">{champ.cost} Vàng</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-10 text-slate-500 space-y-2">
              <span className="text-3xl block">♟️</span>
              <p className="text-xs">Hãy nhấp vào một ô Hex bất kỳ trên bàn cờ để đặt tướng và trang bị!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
