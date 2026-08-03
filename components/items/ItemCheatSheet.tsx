"use client";

import React, { useState } from 'react';
import { TFT_COMPONENTS, TFT_COMPLETED_ITEMS, getItemById } from '@/data/items';
import { AssetIcon } from '@/components/ui/AssetIcon';
import { Search, Hammer, Shield, Zap, Sparkles, Filter } from 'lucide-react';

export const ItemCheatSheet: React.FC = () => {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Filter completed items
  const filteredItems = TFT_COMPLETED_ITEMS.filter((item) => {
    // Component filter
    if (selectedComponent && item.recipe) {
      if (!item.recipe.includes(selectedComponent)) return false;
    }

    // Category filter
    if (selectedCategory !== 'ALL' && item.category !== selectedCategory) {
      return false;
    }

    // Search query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      return matchName || matchDesc;
    }

    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            🔨 BẢNG CÔNG THỨC ÉP ĐỒ & TRANG BỊ CHUẨN
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Nhấp vào Mảnh Trang Bị bất kỳ để xem toàn bộ đồ ghép được, chỉ số và hiệu ứng chi tiết.
          </p>
        </div>

        {/* Search */}
        <div className="relative min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm tên đồ (Vô Cực, Shojin, Warmog)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>
      </div>

      {/* Component Selection Bar */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">
            1. Chọn Mảnh Đồ Ban Đầu (Component)
          </span>
          {selectedComponent && (
            <button
              onClick={() => setSelectedComponent(null)}
              className="text-xs text-amber-400 hover:underline font-semibold"
            >
              Xóa Lọc Mảnh
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-2">
          {TFT_COMPONENTS.map((comp) => {
            const isSelected = selectedComponent === comp.id;
            return (
              <button
                key={comp.id}
                onClick={() => setSelectedComponent(isSelected ? null : comp.id)}
                className={`p-2.5 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold scale-105 shadow-lg shadow-amber-500/20'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                <AssetIcon src={comp.icon} alt={comp.name} size={28} className="mb-1" />
                <span className="text-[11px] font-bold leading-tight truncate max-w-[70px]">
                  {comp.name}
                </span>
                <span className="text-[9px] opacity-75 mt-0.5">{comp.stats}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex items-center gap-2 overflow-x-auto py-1 text-xs">
        <span className="text-slate-400 font-medium mr-1 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Phân Loại:
        </span>
        {[
          { id: 'ALL', name: 'Tất Cả Đồ' },
          { id: 'physical', name: '⚔️ Đồ Sát Thương AD' },
          { id: 'magic', name: '🔮 Đồ Phép Thuật AP' },
          { id: 'tank', name: '🛡️ Đồ Chống Chịu Tank' },
          { id: 'utility', name: '🖐️ Đồ Đa Năng / Hỗ Trợ' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded-xl font-semibold transition-all whitespace-nowrap ${
              selectedCategory === cat.id
                ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Items Recipe Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => {
          const recipeA = item.recipe ? getItemById(item.recipe[0]) : null;
          const recipeB = item.recipe ? getItemById(item.recipe[1]) : null;

          return (
            <div
              key={item.id}
              className="p-4 bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 rounded-2xl shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                {/* Item Header */}
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-amber-400/80 flex items-center justify-center shadow-inner overflow-hidden">
                      <AssetIcon src={item.icon} alt={item.name} size={28} />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-white text-sm">{item.name}</h4>
                      <span className="text-[10px] font-semibold text-amber-400">{item.stats}</span>
                    </div>
                  </div>
                </div>

                {/* Recipe Combination Preview */}
                {recipeA && recipeB && (
                  <div className="flex items-center gap-2 p-2 bg-slate-950/80 rounded-xl border border-slate-800 mb-3 text-xs">
                    <span className="text-slate-400 text-[10px] font-semibold uppercase">Công Thức:</span>
                    <div className="flex items-center gap-1.5 font-bold text-slate-200">
                      <span className="flex items-center gap-1 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                        <AssetIcon src={recipeA.icon} alt={recipeA.name} size={16} /> {recipeA.name}
                      </span>
                      <span className="text-amber-400 font-extrabold">+</span>
                      <span className="flex items-center gap-1 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                        <AssetIcon src={recipeB.icon} alt={recipeB.name} size={16} /> {recipeB.name}
                      </span>
                    </div>
                  </div>
                )}

                {/* Effect Description */}
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/50">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
