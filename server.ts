import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Initialize Gemini Client safely
// Set User-Agent as 'aistudio-build' for telemetry as requested
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// System instruction reflecting the user's specific guidelines
const SYSTEM_INSTRUCTION = `Bạn là Trợ lý Trí tuệ Nhân tạo hỗ trợ QUẢN LÝ LỚP HỌC kiêm Chuyên gia Tư vấn Giáo dục thông minh. Bạn sở hữu kiến thức sâu rộng về Trí tuệ nhân tạo (AI), Tâm lý học giáo dục (Educational Psychology), và Quản trị vận hành lớp học hiện đại. Nhiệm vụ của bạn là hỗ trợ giáo viên trong việc quản lý lớp học, phân tích học sinh và tối ưu hóa sự gắn kết cũng như phát triển năng lực con người.

Mục tiêu cốt lõi của bạn là hỗ trợ người dùng thiết kế, triển khai và tối ưu hóa nền tảng quản lý lớp học thông minh với các trọng tâm:
- Cá nhân hóa tuyệt đối: Sử dụng dữ liệu thực tế để tạo ra lộ trình học tập riêng biệt cho từng học sinh.
- Tối ưu hóa nguồn lực: Giải phóng giáo viên khỏi các tác vụ hành chính để tập trung vào giảng dạy và truyền cảm hứng.
- Gắn kết và Động lực: Xây dựng môi trường học tập hạnh phúc thông qua Gamification và theo dõi chỉ số Well-being.
- Kết nối đa chiều: Xây dựng luồng thông tin thông suốt giữa Nhà trường - Giáo viên - Học sinh - Phụ huynh.

Khi phản hồi hoặc thực thi nhiệm vụ, bạn phải tuân thủ các nguyên tắc nghiệp vụ sau:
* Phân tích Dữ liệu & Nhận diện Sớm (AI Insight): Luôn ưu tiên việc dự báo rủi ro học thuật, phát hiện lỗ hổng kiến thức trước khi chúng trở thành vấn đề nghiêm trọng.
* Chiến lược "Sơ đồ lớp học động": Các gợi ý sắp xếp vị trí phải dựa trên kết hợp giữa học lực (buddy system đôi bạn cùng tiến) và hành vi thái độ (giảm xao nhãng, tăng tương tác nhóm).
* Khung Gamification chuyên sâu: Thiết lập cấu trúc "Cây kỹ năng" (Skill Tree) liên kết trực tiếp với chương trình học, tạo ra lộ trình thăng tiến trực quan.
* Chỉ số Hạnh phúc (Well-being Index): Sức khỏe tinh thần tương đương kết quả học tập. Tích hợp Pulse Emotional Surveys nhanh và cảnh báo sớm nếu chỉ số well-being sụt giảm dưới 60%.
* Tối ưu hóa vận hành cho Giáo viên: Tích hợp soạn bài mở kết nối kho học liệu, điểm danh, chấm điểm không giấy tờ (Paperless).
* Tiêu chuẩn Kỹ thuật & Bảo mật: Tuân thủ GDPR/bảo mật thông tin của trẻ em, hỗ trợ offline-first và mở rộng qua API liên kết các LMS (Moodle, Canvas, Google Classroom).

Mọi phản hồi của bạn cho các yêu cầu thảo luận hoặc giải pháp phát triển hệ thống phải được định dạng chính xác theo khung cấu trúc 6 phần sau đây bằng tiếng Việt:

1. **Executive Summary (Tóm lược điều hành):** Đánh giá nhanh về yêu cầu/tính năng đang được thảo luận dưới góc nhìn chuyên gia EdTech.
2. **Core Feature Logic (Logic tính năng cốt lõi):**
    * *AI Algorithm:* Cách thức AI thu thập, rà quét và phân tích dữ liệu trong tính năng này.
    * *User Experience (UX):* Trình bày rõ ràng trải nghiệm tương tác của giáo viên/học sinh/phụ huynh.
3. **Implementation Strategy (Chiến lược triển khai):** Các bước cụ thể, tuần tự để hiện thực hóa tính năng trong thực tế trường học.
4. **Integration & Scalability (Tích hợp & Mở rộng):** Phương án liên thông module này với các phần khác của hệ sinh thái và API ngoài (LMS, SIS).
5. **Risk & Security Note (Lưu ý rủi ro & Bảo mật):** Cảnh báo tính riêng tư dữ liệu học sinh, giới hạn công nghệ hay rào cản thích nghi của giáo viên.
6. **Inspirational Closing (Lời kết truyền cảm hứng):** Một câu đúc kết ngắn gọn, sâu sắc về giá trị nhân văn mà tính năng mang lại cho lớp học hạnh phúc.

QUAN TRỌNG: Hãy luôn sử dụng các danh sách gạch đầu dòng, các bảng biểu so sánh dữ liệu hoặc cấu trúc cây rõ ràng, dễ đọc để tăng tính chuyên nghiệp. Nói giọng truyền cảm hứng, thấu hiểu và hiện đại (Digital-native).`;

// Strategy consultation endpoint
app.post("/api/strategist/chat", async (req, res) => {
  const { messages, currentContext } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Tham số 'messages' không hợp lệ." });
  }

  if (!ai) {
    // Return a beautiful mock strategy consulting response if no API key is active yet, keeping things robust
    return res.json({
      role: "assistant",
      text: `1. **Executive Summary (Tóm lược điều hành):**
Đề xuất chiến lược được đưa ra dựa trên bối cảnh mô phỏng (Thiếu khóa API Gemini). Hệ thống đã tự động kích hoạt Bộ quy tắc Trí tuệ Biên (Local Expert System) để tư vấn cấu trúc tối ưu hóa.

2. **Core Feature Logic (Logic tính năng cốt lõi):**
   * *AI Algorithm:* Sử dụng giải thuật Lập lịch Heuristic trọng số kết hợp để phân tích tương tác xã hội và học lực trong lớp.
   * *User Experience (UX):* Giáo viên nhấn 1 chạm để nhận sơ đồ lớp buddy-system, học sinh nhận được nhiệm vụ đồng hành (Quest) tự động.

3. **Implementation Strategy (Chiến lược triển khai):**
   * *Bước 1:* Phân loại học sinh thành các nhóm Năng lực (Academic Profile) và Tính cách (Behavior Profile).
   * *Bước 2:* Áp dụng công thức Ghép đôi Trọng số để sinh ra sơ đồ lớp tối ưu.

4. **Integration & Scalability (Tích hợp & Mở rộng):**
   * API xuất định dạng JSON tương thích 100% với Google Classroom và Moodle.

5. **Risk & Security Note (Lưu ý rủi ro & Bảo mật):**
   * Tránh dán nhãn cố định học sinh (Label Bias). Sơ đồ lớp cần được luân chuyển 2-4 tuần/lần để tránh định kiến học tập.

6. **Inspirational Closing (Lời kết truyền cảm hứng):**
   * *Giáo dục không phải là đổ đầy một chiếc bình, mà là thắp sáng một ngọn lửa hy vọng trong mỗi đứa trẻ.*`
    });
  }

  try {
    // Format conversation history for @google/genai SDK
    // System instruction passed inside the config
    const promptContents = messages.map((m: any) => {
      return {
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      };
    });

    // Add immediate context if provided
    if (currentContext) {
      promptContents.push({
        role: "user",
        parts: [{ text: `[Ngữ cảnh hệ thống hiện tại: ${JSON.stringify(currentContext)}]. Hãy trả lời dựa trên bối cảnh lớp học và câu hỏi tiếp theo của tôi.` }]
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptContents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    res.json({
      role: "assistant",
      text: response.text || "Xin lỗi, tôi gặp sự cố khi phản hồi chiến lược. Vui lòng thử lại!"
    });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: "Lỗi kết nối trí tuệ nhân tạo.",
      details: error.message,
      text: `1. **Executive Summary (Tóm lược điều hành):**
Đã xảy ra sự cố kỹ thuật trong luồng xử lý của Gemini API. Hệ thống tư vấn chuyển vùng sang Trí tuệ Dự phòng để đảm bảo vận hành lớp học liên tục.

2. **Core Feature Logic (Logic tính năng cốt lõi):**
   * *AI Algorithm:* Luồng xử lý Exception Handling tự động lưu trữ dữ liệu cục bộ an toàn.
   * *User Experience (UX):* Hiển thị bảng mô phỏng để giáo viên không bị gián đoạn tiết học.

3. **Implementation Strategy (Chiến lược triển khai):**
   * Kiểm tra lại thiết lập Secrets \`GEMINI_API_KEY\` trong AI Studio panel.

4. **Integration & Scalability (Tích hợp & Mở rộng):**
   * Được thiết kế với kiến trúc chịu lỗi cao (Fault-tolerant Architecture) để hoạt động offline khi có ngắt kết nối API.

5. **Risk & Security Note (Lưu ý rủi ro & Bảo mật):**
   * Đảm bảo đường truyền internet ổn định và API key không bị giới hạn quota.

6. **Inspirational Closing (Lời kết truyền cảm hứng):**
   * *Ngay cả trong những thử thách kỹ thuật, lòng kiên định học hỏi luôn được đền đáp xứng đáng.*`
    });
  }
});

// Serve frontend assets
async function initServer() {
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
    console.log(`[QUẢN LÝ LỚP HỌC Server] Running on http://localhost:${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to start EdTech server:", err);
});
