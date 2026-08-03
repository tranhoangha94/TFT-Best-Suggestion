import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily or safely on server
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY chưa được cấu hình trong môi trường.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API Route for AI TFT Coach
app.post("/api/tft-coach", async (req, res) => {
  try {
    const { stage, hp, gold, currentBoard, benchItems, augmentChoices, userQuestion } = req.body;

    const ai = getGeminiClient();

    const prompt = `Bạn là một Huấn Luyện Viên Đấu Trường Chân Lý (TFT / ĐTCL) chuyên nghiệp level Thách Đấu. Hãy đưa ra phân tích chuyên sâu, chiến thuật ngắn gọn, rõ ràng và dễ áp dụng bằng Tiếng Việt dựa trên thông tin sau:

- Giai đoạn trận đấu (Stage): ${stage || "Chưa rõ"}
- Máu hiện tại (HP): ${hp || "Không rõ"} HP
- Vàng hiện tại: ${gold || "Không rõ"} Vàng
- Đội hình / Tướng hiện tại trên sân & hàng chờ: ${currentBoard || "Chưa nhập"}
- Trang bị đang có trên hàng chờ: ${benchItems || "Chưa nhập"}
- Các Lõi Công Nghệ đang chọn (Lõi Hextech): ${augmentChoices || "Chưa nhập"}
- Câu hỏi / Yêu cầu cụ thể của người chơi: ${userQuestion || "Hãy cho tôi lời khuyên tối ưu nhất cho ván đấu này."}

Hãy trả lời theo cấu trúc chuẩn:
1. 🎯 **Đánh Giá Thế Trận & Hướng Đi Tối Ưu**: (Nên chốt đội hình meta nào phù hợp nhất với trang bị và tướng đang có)
2. ⚔️ **Lên Đồ Tối Ưu (Itemization)**: (Nên ghép trang bị gì ngay lập tức để giữ máu hoặc chuỗi thắng/thua)
3. 🔮 **Lựa Chọn Lõi Công Nghệ**: (Khuyên chọn lõi nào trong số các lựa chọn)
4. 📈 **Chiến Thuật Lên Cấp & Roll Vàng**: (Khi nào lên cấp, khi nào cạn tiền/ép cấp, vị trí đứng bài chống sát thủ hoặc khống chế)

Độ dài vừa phải, ngắn gọn, dùng đúng thuật ngữ ĐTCL Tiếng Việt (BiS, Reroll, Fast 8, Tanker, Carry, Chinh Phục, Tái Chế, Tốc Đánh, Sát Thương Phép/Vật Lý).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      },
    });

    const advice = response.text || "Chưa thể khởi tạo phân tích lúc này. Vui lòng thử lại.";
    return res.json({ success: true, advice });
  } catch (error: any) {
    console.error("Error in /api/tft-coach:", error);
    return res.status(500).json({
      success: false,
      error: error?.message || "Đã xảy ra lỗi khi kết nối với Trợ lý AI TFT.",
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TFT Meta App running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
