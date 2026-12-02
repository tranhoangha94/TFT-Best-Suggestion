import { GoogleGenAI } from "@google/genai";

export function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY chưa được cấu hình trong môi trường.");
  }

  return new GoogleGenAI({ apiKey });
}

export function buildCoachPrompt(input: {
  stage?: string;
  hp?: string;
  gold?: string;
  currentBoard?: string;
  benchItems?: string;
  augmentChoices?: string;
  userQuestion?: string;
}) {
  const {
    stage,
    hp,
    gold,
    currentBoard,
    benchItems,
    augmentChoices,
    userQuestion,
  } = input;

  return `Bạn là một Huấn Luyện Viên Đấu Trường Chân Lý (TFT / ĐTCL) chuyên nghiệp level Thách Đấu cho Set 19 Prismatic Tour (Patch 19.1, snapshot ~3/12/2026). Meta sớm: Nine at the Disco (Zeri), Beach Party (Zac/Graves), K/DA Rising Stars, Hype Train (Hyperpop), Classical Jhin, Draven n Bass. Cơ chế chính: Unlockable champions + Prismatic Trait Quests (Heartsteel/KDA/Pentakill/True Damage/Ionic Spark). XP 7→8 đã về 60. Hãy đưa ra phân tích chuyên sâu, chiến thuật ngắn gọn, rõ ràng và dễ áp dụng bằng Tiếng Việt dựa trên thông tin sau:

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

Độ dài vừa phải, ngắn gọn, dùng đúng thuật ngữ ĐTCL Tiếng Việt (BiS, Reroll, Fast 8, Fast 9, Tanker, Carry, Unlock, K/DA, Jazz, Beach Pop, Hyperpop, Illbeats, Hype, Bling, Tốc Đánh, Sát Thương Phép/Vật Lý).`;
}
