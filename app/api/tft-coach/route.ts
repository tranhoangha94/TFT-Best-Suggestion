import { NextRequest, NextResponse } from "next/server";
import { buildCoachPrompt, getGeminiClient } from "@/lib/gemini";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      stage,
      hp,
      gold,
      currentBoard,
      benchItems,
      augmentChoices,
      userQuestion,
    } = body;

    const ai = getGeminiClient();
    const prompt = buildCoachPrompt({
      stage,
      hp,
      gold,
      currentBoard,
      benchItems,
      augmentChoices,
      userQuestion,
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      },
    });

    const advice =
      response.text || "Chưa thể khởi tạo phân tích lúc này. Vui lòng thử lại.";

    return NextResponse.json({ success: true, advice });
  } catch (error: unknown) {
    console.error("Error in /api/tft-coach:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Đã xảy ra lỗi khi kết nối với Trợ lý AI TFT.";

    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
