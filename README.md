# ĐTCL Meta — TFT Best Suggestion

Web app gợi ý đội hình mạnh nhất hiện tại trong **Đấu Trường Chân Lý** (TFT) — **Set 17: Space Gods (Patch 17.8)**: meta comps, sơ đồ hex, công thức trang bị và trợ lý AI Coach.

## Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Gemini AI (`/api/tft-coach`)

## Cấu trúc thư mục

```text
app/                  # Routes & API (App Router)
  api/tft-coach/      # Route handler Gemini AI Coach
  builder/            # Tự dựng board 28 hex
  coach/              # Trợ lý AI
  items/              # Công thức trang bị
components/
  board/              # HexBoard, CustomBoardBuilder
  coach/              # AICoach
  comps/              # CompCard, MetaCompsView, modal chi tiết
  items/              # ItemCheatSheet
  layout/             # Navbar, Footer
data/                 # Champions, items, traits, augments, meta comps
lib/                  # Gemini helpers
types/                # Shared TypeScript types
```

## Chạy dự án

```bash
npm install
cp .env.example .env   # thêm GEMINI_API_KEY nếu dùng AI Coach
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Scripts

| Lệnh | Mô tả |
|------|--------|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm start` | Chạy production |
| `npm run lint` | Lint |
