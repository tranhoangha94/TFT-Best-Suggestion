"use client";

import React, { useEffect, useState } from 'react';
import { Bot, Sparkles, Send, RefreshCw, X, Shield, Trophy, Zap, AlertCircle } from 'lucide-react';

interface AICoachProps {
  initialQuestion?: string;
  onClose?: () => void;
}

export const AICoach: React.FC<AICoachProps> = ({ initialQuestion = '', onClose }) => {
  const [stage, setStage] = useState<string>('3-2');
  const [hp, setHp] = useState<string>('75');
  const [gold, setGold] = useState<string>('45');
  const [currentBoard, setCurrentBoard] = useState<string>('');
  const [benchItems, setBenchItems] = useState<string>('');
  const [augmentChoices, setAugmentChoices] = useState<string>('');
  const [userQuestion, setUserQuestion] = useState<string>(initialQuestion);

  useEffect(() => {
    if (initialQuestion) setUserQuestion(initialQuestion);
  }, [initialQuestion]);

  const [loading, setLoading] = useState<boolean>(false);
  const [advice, setAdvice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConsultAI = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setAdvice(null);

    try {
      const response = await fetch('/api/tft-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stage,
          hp,
          gold,
          currentBoard,
          benchItems,
          augmentChoices,
          userQuestion: userQuestion || 'Hãy phân tích bài của tôi và đưa ra lời khuyên tối ưu nhất.',
        }),
      });

      const data = await response.json();

      if (data.success) {
        setAdvice(data.advice);
      } else {
        setError(data.error || 'Đã xảy ra lỗi khi phân tích.');
      }
    } catch (err: any) {
      setError(err?.message || 'Không thể kết nối với server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 bg-gradient-to-r from-purple-950/80 via-slate-900 to-indigo-950/80 border border-purple-800/50 rounded-2xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white text-2xl shadow-lg shadow-purple-500/30">
            <Bot className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              TRỢ LÝ AI HUẤN LUYỆN VIÊN ĐTCL <span className="text-purple-400 text-xs px-2 py-0.5 rounded-full bg-purple-900/60 border border-purple-700">GEMINI 3.6</span>
            </h2>
            <p className="text-xs text-purple-200 mt-0.5">
              Nhập thế trận hiện tại (Stage, Máu, Vàng, Tướng, Đồ) để AI Thách Đấu tư vấn hướng xoay bài & lên đồ tối ưu!
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Form Input Grid */}
      <form onSubmit={handleConsultAI} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Stage */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
              Giai Đoạn (Stage):
            </label>
            <input
              type="text"
              placeholder="VD: 3-2, 4-1..."
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* HP */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
              Máu Hiện Tại (HP):
            </label>
            <input
              type="text"
              placeholder="VD: 75 HP"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Gold */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
              Vàng Hiện Tại:
            </label>
            <input
              type="text"
              placeholder="VD: 50 Vàng"
              value={gold}
              onChange={(e) => setGold(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Current Board & Bench */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
              Đội Hình & Tướng Đang Có:
            </label>
            <textarea
              rows={2}
              placeholder="VD: Có Draven 2 sao, Swain 1 sao, Violet 2 sao, đang giữ Ambessa 1 sao trên hàng chờ..."
              value={currentBoard}
              onChange={(e) => setCurrentBoard(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-purple-500 resize-none"
            />
          </div>

          {/* Bench Items */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
              Mảnh Đồ / Đồ Trên Hàng Chờ:
            </label>
            <textarea
              rows={2}
              placeholder="VD: Có Kiếm BF, Gậy Quá Khổ, Giáp Lưới, 1 Huyết Kiếm chưa dùng..."
              value={benchItems}
              onChange={(e) => setBenchItems(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-purple-500 resize-none"
            />
          </div>
        </div>

        {/* Augment Choices */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
            Các Lõi Lựa Chọn (Nếu đang trong chọn Lõi Hextech):
          </label>
          <input
            type="text"
            placeholder="VD: Lõi 1: Huy Hiệu Chinh Phục, Lõi 2: Hàng Chờ Tiến Hóa, Lõi 3: Tiếp Sức Combat"
            value={augmentChoices}
            onChange={(e) => setAugmentChoices(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
          />
        </div>

        {/* Question Prompt */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
            Câu Hỏi / Thắc Mắc Cụ Thể Của Bạn:
          </label>
          <input
            type="text"
            placeholder="VD: Tôi nên ghép đồ gì ngay lập tức để giữ máu? Có nên ép Cấp 7 roll hay tích tiền Fast 8?"
            value={userQuestion}
            onChange={(e) => setUserQuestion(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-purple-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Đang phân tích thế trận với Gemini AI...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Phân Tích Thế Trận & Đưa Ra Lời Khuyên Tối Ưu</span>
            </>
          )}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-950/80 border border-red-800 rounded-2xl flex items-center gap-3 text-red-300 text-xs">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Render AI Advice Output */}
      {advice && (
        <div className="p-6 bg-slate-900 border border-purple-500/40 rounded-2xl space-y-4 shadow-2xl animate-fadeIn">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-black text-white">LỜI KHUYÊN CHIẾN THUẬT TỪ HUẤN LUYỆN VIÊN GEMINI AI</h3>
          </div>

          <div className="prose prose-invert max-w-none text-xs leading-relaxed text-slate-200 whitespace-pre-wrap">
            {advice}
          </div>
        </div>
      )}
    </div>
  );
};
