"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Filter, Search } from "lucide-react";
import { CompCard } from "@/components/comps/CompCard";
import { CompDetailModal } from "@/components/comps/CompDetailModal";
import { META_COMPS } from "@/data/metaComps";
import { getTraitById } from "@/data/traits";
import type { MetaComp, PlaystyleType, TierType } from "@/types";

export function MetaCompsView() {
  const router = useRouter();
  const [selectedComp, setSelectedComp] = useState<MetaComp | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTier, setSelectedTier] = useState<TierType | "ALL">("ALL");
  const [selectedPlaystyle, setSelectedPlaystyle] = useState<
    PlaystyleType | "ALL"
  >("ALL");

  const filteredComps = useMemo(() => {
    return META_COMPS.filter((comp) => {
      if (selectedTier !== "ALL" && comp.tier !== selectedTier) return false;
      if (selectedPlaystyle !== "ALL" && comp.playstyle !== selectedPlaystyle) {
        return false;
      }

      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        return (
          comp.name.toLowerCase().includes(q) ||
          comp.subtitle.toLowerCase().includes(q) ||
          comp.description.toLowerCase().includes(q) ||
          comp.coreChampionIds.some((id) => id.toLowerCase().includes(q)) ||
          comp.activeTraits.some((t) => {
            const trait = getTraitById(t.traitId);
            return (
              t.traitId.toLowerCase().includes(q) ||
              (trait?.name.toLowerCase().includes(q) ?? false)
            );
          })
        );
      }

      return true;
    });
  }, [selectedTier, selectedPlaystyle, searchQuery]);

  const handleAskAICoachForComp = (compName: string) => {
    const question = `Tôi đang hướng tới chơi bài ${compName}. Hãy cho tôi lời khuyên về cách xoay bài, chọn lõi và tối ưu hóa vị trí đứng cho đội hình này.`;
    router.push(`/coach?q=${encodeURIComponent(question)}`);
  };

  return (
    <div className="space-y-6">
      <div className="p-5 bg-gradient-to-r from-amber-950/60 via-slate-900 to-orange-950/60 border border-amber-500/30 rounded-2xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-extrabold text-white">
            CẬP NHẬT ĐỘI HÌNH META MỚI NHẤT SET 17 — SPACE GODS (PATCH 17.8)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Meta hiện tại: 5 Siêu Thú, Zoe Dẫn Truyền, N.O.V.A. Akali, Chiêm
            Tinh Xayah, Hành Tinh Nami & Miss Fortune — kèm sơ đồ hex & lộ trình
            xoay bài.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-amber-300 font-bold bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/30 shrink-0">
          <CheckCircle2 className="w-4 h-4 text-amber-400" />
          <span>Đã xác minh Dữ liệu Rank Thách Đấu</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs p-3 bg-slate-900/60 border border-slate-800 rounded-2xl">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm tướng (Xayah, Akali...), tộc (Siêu Thú, Chiêm Tinh)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          <span className="text-slate-400 text-[11px] font-medium mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3" /> Tier:
          </span>
          {(["ALL", "S+", "S", "A+", "A"] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setSelectedTier(tier)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                selectedTier === tier
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold"
                  : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
              }`}
            >
              {tier === "ALL" ? "Tất Cả Tier" : `Tier ${tier}`}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          <span className="text-slate-400 text-[11px] font-medium mr-1">
            Lối Chơi:
          </span>
          {(
            ["ALL", "Fast 8", "Fast 9", "Reroll Lvl 6", "Reroll Lvl 7"] as const
          ).map((ps) => (
            <button
              key={ps}
              type="button"
              onClick={() => setSelectedPlaystyle(ps)}
              className={`px-2 py-1 rounded-md text-[11px] font-medium transition-all ${
                selectedPlaystyle === ps
                  ? "bg-blue-500/20 text-blue-300 border border-blue-500/50 font-bold"
                  : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
              }`}
            >
              {ps === "ALL" ? "Tất Cả" : ps}
            </button>
          ))}
        </div>
      </div>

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
          <h3 className="text-lg font-bold text-white">
            Không Tìm Thấy Đội Hình Phù Hợp
          </h3>
          <p className="text-xs text-slate-400">
            Thử tìm kiếm với từ khóa khác hoặc bỏ lọc Tier/Lối chơi.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedTier("ALL");
              setSelectedPlaystyle("ALL");
            }}
            className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl hover:bg-amber-400 transition-colors"
          >
            Xóa Lọc & Hiển Thị Tất Cả
          </button>
        </div>
      )}

      {selectedComp && (
        <CompDetailModal
          comp={selectedComp}
          onClose={() => setSelectedComp(null)}
          onAskAICoach={handleAskAICoachForComp}
        />
      )}
    </div>
  );
}
