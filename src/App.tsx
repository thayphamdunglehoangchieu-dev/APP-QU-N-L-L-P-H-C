import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Users, 
  Compass, 
  Trophy, 
  Heart, 
  BookOpen, 
  Send, 
  AlertTriangle, 
  Plus, 
  Check, 
  ExternalLink, 
  TrendingDown, 
  TrendingUp, 
  Award, 
  ChevronRight,
  Shield, 
  Zap, 
  RefreshCw,
  HelpCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { initialStudents, initialSkillNodes, initialQuests, initialLessonPlans } from "./initialData";
import { Student, SkillNode, Quest, LessonPlan, Message } from "./types";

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

export default function App() {
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem("classroom_students");
    return saved ? JSON.parse(saved) : initialStudents;
  });
  const [skills, setSkills] = useState<SkillNode[]>(() => {
    const saved = localStorage.getItem("classroom_skills");
    return saved ? JSON.parse(saved) : initialSkillNodes;
  });
  const [quests, setQuests] = useState<Quest[]>(() => {
    const saved = localStorage.getItem("classroom_quests");
    return saved ? JSON.parse(saved) : initialQuests;
  });
  const [lessons, setLessons] = useState<LessonPlan[]>(() => {
    const saved = localStorage.getItem("classroom_lessons");
    return saved ? JSON.parse(saved) : initialLessonPlans;
  });
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(() => {
    const saved = localStorage.getItem("classroom_students");
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.length > 0 ? parsed[0] : null;
    }
    return initialStudents[3];
  });
  const [activeTab, setActiveTab] = useState<"seating" | "skills" | "lessons" | "wellbeing">("seating");

  // Gemini API Configuration States
  const [selectedModel, setSelectedModel] = useState(() => {
    return localStorage.getItem("classroom_ai_model") || "gemini-3-flash-preview";
  });
  const [apiKey, setApiKey] = useState(() => {
    return localStorage.getItem("classroom_api_key") || "";
  });
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(() => {
    const savedKey = localStorage.getItem("classroom_api_key");
    return !savedKey; // Open settings modal if no key found
  });

  const callGeminiAPI = async (promptContents: any[], customInstruction?: string) => {
    const models = ["gemini-3-flash-preview", "gemini-3-pro-preview", "gemini-2.5-flash"];
    
    let startIndex = models.indexOf(selectedModel);
    if (startIndex === -1) startIndex = 0;

    let activeKey = apiKey || localStorage.getItem("classroom_api_key") || "";
    if (!activeKey) {
      setIsKeyModalOpen(true);
      throw new Error("403 API_KEY_MISSING: Vui lòng nhập API Key để sử dụng tính năng này!");
    }

    const sysInst = customInstruction || SYSTEM_INSTRUCTION;

    for (let i = 0; i < models.length; i++) {
      const modelIdx = (startIndex + i) % models.length;
      const modelName = models[modelIdx];

      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${activeKey}`;
        
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: promptContents,
            systemInstruction: {
              parts: [{ text: sysInst }]
            },
            generationConfig: {
              temperature: 0.7
            }
          })
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          const errMsg = errData.error?.message || response.statusText || `${response.status}`;
          throw new Error(`${response.status} ${errMsg}`);
        }

        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) {
          throw new Error("API phản hồi rỗng.");
        }

        return text;
      } catch (err: any) {
        console.warn(`Lỗi khi gọi model ${modelName}:`, err);
        if (i === models.length - 1) {
          throw new Error(`Tất cả model đều thất bại. Lỗi cuối cùng: ${err.message}`);
        }
      }
    }
    throw new Error("Không thể gọi API Gemini.");
  };

  // Save to localStorage automatically on changes
  useEffect(() => {
    localStorage.setItem("classroom_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("classroom_skills", JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    localStorage.setItem("classroom_quests", JSON.stringify(quests));
  }, [quests]);

  useEffect(() => {
    localStorage.setItem("classroom_lessons", JSON.stringify(lessons));
  }, [lessons]);

  // Google Sheet URL parsing & sync logic
  const [sheetUrl, setSheetUrl] = useState(() => {
    return localStorage.getItem("classroom_sheet_url") || "https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKv1aMbcptRYs4pyPwvGEFiLk8GgA/edit?usp=sharing";
  });
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(() => localStorage.getItem("classroom_last_sync"));
  const [isAutoSync, setIsAutoSync] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const fetchAndSyncGoogleSheet = async (url: string) => {
    if (!url.trim()) return;
    setIsSyncing(true);
    setSyncError(null);

    try {
      let csvUrl = url.trim();
      if (csvUrl.includes("docs.google.com/spreadsheets")) {
        const sheetIdMatch = csvUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);
        if (sheetIdMatch && sheetIdMatch[1]) {
          const sheetId = sheetIdMatch[1];
          const gidMatch = csvUrl.match(/[#&]gid=([0-9]+)/);
          const gid = gidMatch ? gidMatch[1] : "0";
          csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
        }
      }

      const res = await fetch(csvUrl);
      if (!res.ok) {
        throw new Error("Không thể tải file Google Sheet. Hãy chắc chắn rằng file đã được chia sẻ công khai hoặc Xuất bản lên web.");
      }
      const csvText = await res.text();
      
      const rows = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
      if (rows.length < 2) {
        throw new Error("File Google Sheet rỗng hoặc không đúng định dạng (cần ít nhất 1 dòng tiêu đề và 1 dòng dữ liệu).");
      }

      const headers = parseCSVLine(rows[0]).map(h => h.toLowerCase().trim());
      const importedStudents: Student[] = [];
      
      for (let i = 1; i < rows.length; i++) {
        const cols = parseCSVLine(rows[i]);
        if (cols.length < headers.length) continue;

        const getVal = (headerNames: string[]): string => {
          const idx = headers.findIndex(h => headerNames.some(name => h.includes(name.toLowerCase())));
          return idx !== -1 && idx < cols.length ? cols[idx] : "";
        };

        const id = getVal(["mã học sinh", "id", "std_id", "mã"]) || `std_gs_${i}`;
        const name = getVal(["họ và tên", "name", "họ tên", "tên"]);
        if (!name) continue;

        const academicLevel = Math.max(1, Math.min(5, parseInt(getVal(["học lực", "academiclevel", "trình độ", "academic"])) || 3));
        const behaviorLevel = Math.max(1, Math.min(5, parseInt(getVal(["hành vi", "behaviorlevel", "thái độ", "behavior"])) || 3));
        const happinessScore = Math.max(0, Math.min(100, parseInt(getVal(["hạnh phúc", "happinessscore", "well-being", "happiness"])) || 80));
        
        const attendanceVal = getVal(["điểm danh", "attendance", "vắng"]).toLowerCase();
        let attendance: Student["attendance"] = "present";
        if (attendanceVal.includes("vắng") || attendanceVal === "absent") {
          attendance = "absent";
        } else if (attendanceVal.includes("phép") || attendanceVal === "excused") {
          attendance = "excused";
        }

        const avatarSeed = getVal(["avatar", "avatarseed", "biểu tượng", "hình đại diện"]) || (i % 2 === 0 ? "👦" : "👩‍🎓");

        const math = Math.max(0, Math.min(100, parseInt(getVal(["toán", "math"])) || 50));
        const language = Math.max(0, Math.min(100, parseInt(getVal(["văn", "language", "ngôn ngữ"])) || 50));
        const science = Math.max(0, Math.min(100, parseInt(getVal(["khoa học", "science"])) || 50));
        const softSkills = Math.max(0, Math.min(100, parseInt(getVal(["kỹ năng", "softskills", "kỹ năng mềm"])) || 50));

        const midtermRaw = getVal(["giữa kỳ", "midterm"]);
        const midterm = midtermRaw !== "" ? parseFloat(midtermRaw) : null;
        const finalRaw = getVal(["cuối kỳ", "final"]);
        const final = finalRaw !== "" ? parseFloat(finalRaw) : null;
        const homeworkRaw = getVal(["btvn", "homework", "bài tập"]);
        const homework = homeworkRaw !== "" ? parseFloat(homeworkRaw) : null;

        const col = (i - 1) % 4;
        const row = Math.floor((i - 1) / 4);

        const historyRaw = getVal(["lịch sử hạnh phúc", "wellbeinghistory", "history"]);
        let wellBeingHistory = [80, 80, 80, 80, happinessScore];
        if (historyRaw) {
          const parsedHistory = historyRaw.split(";").map(v => parseInt(v.trim())).filter(v => !isNaN(v));
          if (parsedHistory.length >= 5) {
            wellBeingHistory = parsedHistory.slice(0, 5);
          } else if (parsedHistory.length > 0) {
            wellBeingHistory = [...Array(5 - parsedHistory.length).fill(parsedHistory[0]), ...parsedHistory];
          }
        } else {
          wellBeingHistory = [
            Math.max(0, Math.min(100, happinessScore - 5)),
            Math.max(0, Math.min(100, happinessScore + 2)),
            Math.max(0, Math.min(100, happinessScore - 3)),
            Math.max(0, Math.min(100, happinessScore - 1)),
            happinessScore
          ];
        }

        importedStudents.push({
          id,
          name,
          academicLevel,
          behaviorLevel,
          happinessScore,
          attendance,
          avatarSeed,
          skills: { math, language, science, softSkills },
          grades: { midterm, final, homework },
          seatRow: row,
          seatCol: col,
          wellBeingHistory
        });
      }

      if (importedStudents.length === 0) {
        throw new Error("Không tìm thấy dòng dữ liệu học sinh hợp lệ nào. Kiểm tra lại tên cột.");
      }

      setStudents(importedStudents);
      
      if (importedStudents.length > 0) {
        setSelectedStudent(importedStudents[0]);
      }

      const syncTimeStr = new Date().toLocaleTimeString("vi-VN") + " " + new Date().toLocaleDateString("vi-VN");
      setLastSyncTime(syncTimeStr);
      localStorage.setItem("classroom_sheet_url", url);
      localStorage.setItem("classroom_last_sync", syncTimeStr);
    } catch (err: any) {
      console.error(err);
      setSyncError(err.message || "Lỗi không xác định khi kết nối Google Sheet.");
    } finally {
      setIsSyncing(false);
    }
  };

  const parseCSVLine = (line: string) => {
    const result = [];
    let current = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        result.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }
    result.push(current.trim());
    return result;
  };

  // Initial load if a sheet exists
  useEffect(() => {
    const savedUrl = localStorage.getItem("classroom_sheet_url");
    if (savedUrl) {
      fetchAndSyncGoogleSheet(savedUrl);
    }
  }, []);

  // Auto-sync effect
  useEffect(() => {
    if (!isAutoSync || !sheetUrl) return;
    
    const interval = setInterval(() => {
      fetchAndSyncGoogleSheet(sheetUrl);
    }, 30000);

    return () => clearInterval(interval);
  }, [isAutoSync, sheetUrl]);

  // Chat state
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: `Chào bạn, tôi là **Trợ lý Trí tuệ Nhân tạo hỗ trợ QUẢN LÝ LỚP HỌC**. 

Tôi sẵn sàng hỗ trợ bạn tối ưu hóa sơ đồ học tập động, thiết lập lộ trình game hóa (Cây kỹ năng học thuật), và xử lý sớm các cảnh báo giảm chỉ số hạnh phúc (Well-being Alert) trong lớp. Hãy chọn một mẫu tư vấn nhanh bên dưới hoặc đặt câu hỏi trực tiếp cho tôi!`,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoadingChat, setIsLoadingChat] = useState(false);
  const [quickPollVote, setQuickPollVote] = useState<string>("neutral");

  // Lesson plan creator state
  const [newLessonTitle, setNewLessonTitle] = useState("");
  const [newLessonSubject, setNewLessonSubject] = useState<"math" | "language" | "science" | "softSkills">("math");
  const [newLessonGoal, setNewLessonGoal] = useState("");

  // Statistics
  const averageWellBeing = Math.round(
    students.reduce((acc, curr) => acc + curr.happinessScore, 0) / students.length
  );
  
  const totalCompletedQuests = quests.filter(q => q.completed).length;
  const attendanceRate = Math.round(
    (students.filter(s => s.attendance === "present").length / students.length) * 100
  );

  // Quick Chat Suggestion Handler
  const handleQuickPrompt = (prompt: string) => {
    sendMessage(prompt);
  };

  // Chat message submitter
  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsLoadingChat(true);

    try {
      // Map message history to Gemini API structure
      const promptContents = [...messages, userMsg].map(m => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      }));

      // Add dynamic current context to prompt
      const currentContext = {
        alertStudents: students.filter(s => s.happinessScore < 60).map(s => ({ name: s.name, score: s.happinessScore })),
        buddySystemNeeds: students.filter(s => s.academicLevel <= 2 || s.behaviorLevel <= 2).map(s => s.name),
        unlockedSkillsCount: skills.filter(s => s.unlocked).length,
        completedQuests: quests.filter(q => q.completed).map(q => q.title)
      };
      
      promptContents.push({
        role: "user",
        parts: [{ text: `[Ngữ cảnh lớp học hiện tại: ${JSON.stringify(currentContext)}]. Hãy trả lời dựa trên bối cảnh lớp học và câu hỏi tiếp theo của tôi.` }]
      });

      const responseText = await callGeminiAPI(promptContents);
      
      setMessages(prev => [...prev, {
        role: "assistant",
        text: responseText,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (err: any) {
      console.error(err);
      setMessages(prev => [...prev, {
        role: "assistant",
        text: `Đã xảy ra lỗi kết nối trí tuệ nhân tạo:\n\n⚠️ ${err.message}`,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoadingChat(false);
    }
  };

  // Live Auto Buddy Re-seating optimizer (Simulated AI layout engine)
  const handleOptimizeSeating = () => {
    // Strategy: Pair high academic level (4-5) with struggling academic (1-2) or hyperactive (behavior 1-2)
    const sorted = [...students];
    const totalStudents = sorted.length;
    if (totalStudents === 0) return;
    const numCols = 4;
    const numRows = Math.max(3, Math.ceil(totalStudents / numCols));
    const gridSize = numRows * numCols;
    const optimizedGrid: Student[] = Array(gridSize).fill(null);

    // Filter into mentors and minders
    const mentors = sorted.filter(s => s.academicLevel >= 4 && s.behaviorLevel >= 4);
    const needAssistance = sorted.filter(s => s.academicLevel <= 2 || s.behaviorLevel <= 2);
    const regulars = sorted.filter(s => !mentors.includes(s) && !needAssistance.includes(s));

    // Place needAssistance next to mentors row by row
    let assistIdx = 0;
    let mentorIdx = 0;
    let regularIdx = 0;

    for (let row = 0; row < numRows; row++) {
      for (let col = 0; col < numCols; col++) {
        const index = row * numCols + col;
        
        if (col === 0 || col === 2) {
          if (assistIdx < needAssistance.length) {
            optimizedGrid[index] = { ...needAssistance[assistIdx], seatRow: row, seatCol: col };
            assistIdx++;
          } else if (regularIdx < regulars.length) {
            optimizedGrid[index] = { ...regulars[regularIdx], seatRow: row, seatCol: col };
            regularIdx++;
          } else if (mentorIdx < mentors.length) {
            optimizedGrid[index] = { ...mentors[mentorIdx], seatRow: row, seatCol: col };
            mentorIdx++;
          }
        } else {
          if (mentorIdx < mentors.length) {
            optimizedGrid[index] = { ...mentors[mentorIdx], seatRow: row, seatCol: col };
            mentorIdx++;
          } else if (regularIdx < regulars.length) {
            optimizedGrid[index] = { ...regulars[regularIdx], seatRow: row, seatCol: col };
            regularIdx++;
          } else if (assistIdx < needAssistance.length) {
            optimizedGrid[index] = { ...needAssistance[assistIdx], seatRow: row, seatCol: col };
            assistIdx++;
          }
        }
      }
    }

    // fallback for empty slots just in case
    const finalGrid = optimizedGrid.map((stud, idx) => {
      if (!stud) {
        const missing = sorted.find(s => !optimizedGrid.some(x => x && x.id === s.id));
        if (missing) {
          return { ...missing, seatRow: Math.floor(idx / numCols), seatCol: idx % numCols };
        }
        return null;
      }
      return stud;
    }).filter((x): x is Student => x !== null);

    setStudents(finalGrid);

    // Auto append prompt explaining this layout option
    handleQuickPrompt("Phân tích cho tôi sự phân bố học lực và tâm lý của mạng lưới Buddy System mới tối ưu hóa!");
  };

  // Change individual student attendance
  const cycleAttendance = (id: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === id) {
        const next: Student["attendance"] = 
          s.attendance === "present" ? "absent" : 
          s.attendance === "absent" ? "excused" : "present";
        return { ...s, attendance: next };
      }
      return s;
    }));
  };

  // Trigger skill complete for active student
  const completeSkillForStudent = (studentId: string, skillId: string, subjectKey: "math" | "language" | "science" | "softSkills") => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const updatedSkills = { ...s.skills, [subjectKey]: Math.min(s.skills[subjectKey] + 15, 100) };
        const bonusHappiness = Math.min(s.happinessScore + 5, 100);
        return { ...s, skills: updatedSkills, happinessScore: bonusHappiness };
      }
      return s;
    }));

    // Update Skill tree completes
    setSkills(prev => prev.map(sk => {
      if (sk.id === skillId) {
        return { ...sk, completedCount: sk.completedCount + 1 };
      }
      return sk;
    }));
  };

  // Add new custom lesson plan
  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLessonTitle.trim()) return;

    const newPlan: LessonPlan = {
      id: `lp_${Date.now()}`,
      title: newLessonTitle,
      subject: newLessonSubject,
      objective: newLessonGoal || "Nắm tinh thần nội dung kiến thức chuẩn quốc gia.",
      gamificationElement: `Hệ thống tích lũy Cúp Vàng học thuật cho nhóm hoàn thành xuất sắc bài giảng ${newLessonSubject}.`,
      resources: ["Tập bách khoa điện tử", "Video mô phỏng tương tác 3D"],
      isCompleted: false
    };

    setLessons(prev => [...prev, newPlan]);
    setNewLessonTitle("");
    setNewLessonGoal("");
    
    // Auto chat notification
    handleQuickPrompt(`Thiết kế hoạt động Gamification cụ thể và lộ trình Cây kỹ năng cho bài học mới soạn: "${newPlan.title}" (${newPlan.subject})`);
  };

  // Submit emotional quick pulse survey simulation
  const handlePulseSurvey = (feeling: string) => {
    setQuickPollVote(feeling);
    
    // Modify student satisfaction slightly based on classroom mood
    let premiumDelta = 0;
    if (feeling === "happy") premiumDelta = 8;
    if (feeling === "neutral") premiumDelta = 1;
    if (feeling === "sad") premiumDelta = -10;

    setStudents(prev => prev.map(s => {
      // randomly shift scores somewhat dynamically for interactive display
      const delta = premiumDelta + Math.floor(Math.random() * 5) - 2;
      const currentVal = Math.max(0, Math.min(100, s.happinessScore + delta));
      return {
        ...s,
        happinessScore: currentVal,
        wellBeingHistory: [...s.wellBeingHistory.slice(1), currentVal]
      };
    }));

    // Chat prompt auto consult about drop
    if (feeling === "sad") {
      handleQuickPrompt(`Các chỉ số Well-being có dấu hiệu sụt mạnh trong khảo sát cảm xúc nhanh vừa rồi. Hãy phân tích các hành động can thiệp khủng hoảng tâm lý khẩn cấp!`);
    } else {
      handleQuickPrompt(`Hãy viết đề xuất hành động ngắn để nhân rộng không khí học tập tích cực sau khi cuộc khảo sát Well-being báo điểm cao.`);
    }
  };

  // Reset all application data
  const handleResetData = () => {
    if (window.confirm("Bạn có chắc chắn muốn đặt lại toàn bộ dữ liệu lớp học về mặc định? Mọi đồng bộ Google Sheet và thay đổi sẽ bị xóa.")) {
      localStorage.removeItem("classroom_students");
      localStorage.removeItem("classroom_skills");
      localStorage.removeItem("classroom_quests");
      localStorage.removeItem("classroom_lessons");
      localStorage.removeItem("classroom_sheet_url");
      localStorage.removeItem("classroom_last_sync");
      window.location.reload();
    }
  };

  // AI Generated content state
  const [aiModalContent, setAiModalContent] = useState<{
    isOpen: boolean;
    title: string;
    text: string;
    isLoading: boolean;
  }>({
    isOpen: false,
    title: "",
    text: "",
    isLoading: false
  });

  const handleGenerateAICustomContent = async (type: "quiz" | "parent_letter", student: Student) => {
    setAiModalContent({
      isOpen: true,
      title: type === "quiz" ? `Đề Ôn Tập Cá Nhân Hóa: ${student.name}` : `Thư Tư Vấn Phụ Huynh: ${student.name}`,
      text: "",
      isLoading: true
    });

    const promptText = type === "quiz" 
      ? `Bỏ qua cấu trúc 6 phần thông thường, hãy viết trực tiếp đề ôn tập cá nhân hóa ngắn gồm 3 câu hỏi trắc nghiệm/tự luận ngắn kèm đáp án gợi ý cho học sinh ${student.name} dựa trên học lực hiện tại (Level ${student.academicLevel}/5, các điểm kỹ năng: Toán: ${student.skills.math}%, Văn: ${student.skills.language}%, Khoa học: ${student.skills.science}%). Đề bài cần tập trung vào các mảng học sinh cần cải thiện và có độ khó vừa phải.`
      : `Bỏ qua cấu trúc 6 phần thông thường, hãy viết trực tiếp một bức thư/tin nhắn ngắn để giáo viên gửi cho phụ huynh của học sinh ${student.name}. Học sinh này có học lực level ${student.academicLevel}/5, hành vi level ${student.behaviorLevel}/5, chỉ số hạnh phúc Well-being hiện tại là ${student.happinessScore}% (xu hướng 5 ngày: ${student.wellBeingHistory.join(" -> ")}). Bức thư cần tinh tế, chia sẻ khách quan về tình trạng của học sinh, và đề xuất phụ huynh cùng đồng hành giải quyết tâm lý/học thuật.`;

    try {
      const promptContents = [{
        role: "user",
        parts: [{ text: promptText }]
      }];

      const responseText = await callGeminiAPI(promptContents);
      
      setAiModalContent(prev => ({
        ...prev,
        text: responseText,
        isLoading: false
      }));
    } catch (err: any) {
      console.error(err);
      setAiModalContent(prev => ({
        ...prev,
        text: `Không thể kết nối với AI Core:\n\n⚠️ ${err.message}`,
        isLoading: false
      }));
    }
  };

  const handleExportToWord = () => {
    const numCols = 4;
    const numRows = Math.max(3, Math.ceil(students.length / numCols));
    let seatingTableHtml = '<table border="1" cellspacing="0" cellpadding="8" style="border-collapse:collapse;width:100%;margin-bottom:20px;font-family:Arial,sans-serif;font-size:11px;">';
    
    seatingTableHtml += `<tr><td colspan="${numCols}" align="center" style="background-color:#e2e8f0;font-weight:bold;text-transform:uppercase;color:#475569;">BÀN GIÁO VIÊN & BẢNG ĐEN</td></tr>`;
    
    for (let r = 0; r < numRows; r++) {
      seatingTableHtml += '<tr>';
      for (let c = 0; c < numCols; c++) {
        const student = students.find(s => s.seatRow === r && s.seatCol === c);
        if (student) {
          const isAlert = student.happinessScore < 60 ? 'color:#dc2626;font-weight:bold;' : '';
          seatingTableHtml += `<td align="center" width="25%" style="border:1px solid #cbd5e1;padding:10px;">
            <div style="font-size:18px;">${student.avatarSeed}</div>
            <div style="font-weight:bold;margin-top:4px;color:#1e293b;">${student.name}</div>
            <div style="font-size:10px;margin-top:2px;color:#64748b;">
              Học lực: L.${student.academicLevel} | <span style="${isAlert}">Hạnh phúc: ${student.happinessScore}%</span>
            </div>
            <div style="font-size:9px;color:#475569;margin-top:2px;">
              ${student.attendance === 'present' ? '✓ Có mặt' : student.attendance === 'absent' ? '✕ Vắng' : 'P Có phép'}
            </div>
          </td>`;
        } else {
          seatingTableHtml += '<td align="center" width="25%" style="border:1px solid #cbd5e1;padding:10px;color:#94a3b8;font-style:italic;">Trống</td>';
        }
      }
      seatingTableHtml += '</tr>';
    }
    seatingTableHtml += '</table>';

    let studentsTableHtml = '<table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse;width:100%;font-family:Arial,sans-serif;font-size:11px;">';
    studentsTableHtml += '<tr style="background-color:#4f46e5;color:white;font-weight:bold;"><th>STT</th><th>Họ và tên</th><th>Học lực</th><th>Hành vi</th><th>Hạnh phúc</th><th>Điểm danh</th><th>Toán</th><th>Văn</th><th>Khoa học</th><th>Kỹ năng</th></tr>';
    
    students.forEach((s, idx) => {
      const isAlert = s.happinessScore < 60 ? 'background-color:#fee2e2;color:#991b1b;font-weight:bold;' : '';
      studentsTableHtml += `<tr style="${isAlert}">
        <td align="center">${idx + 1}</td>
        <td><b>${s.name}</b></td>
        <td align="center">${s.academicLevel}/5</td>
        <td align="center">${s.behaviorLevel}/5</td>
        <td align="center">${s.happinessScore}%</td>
        <td align="center">${s.attendance === 'present' ? 'Có mặt' : s.attendance === 'absent' ? 'Vắng' : 'Có phép'}</td>
        <td align="center">${s.skills.math}%</td>
        <td align="center">${s.skills.language}%</td>
        <td align="center">${s.skills.science}%</td>
        <td align="center">${s.skills.softSkills}%</td>
      </tr>`;
    });
    studentsTableHtml += '</table>';

    let lessonsListHtml = '<ol style="font-family:Arial,sans-serif;font-size:12px;color:#334155;">';
    lessons.forEach(l => {
      lessonsListHtml += `<li style="margin-bottom:8px;">
        <b>${l.title}</b> (${l.subject.toUpperCase()}) - 
        <i>Mục tiêu:</i> ${l.objective} <br/>
        <span style="color:#4f46e5;font-size:11px;">Gamification: ${l.gamificationElement}</span>
        [${l.isCompleted ? 'Hoàn thành ✓' : 'Đang triển khai'}]
      </li>`;
    });
    lessonsListHtml += '</ol>';

    const docHtml = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Báo cáo quản lý lớp học</title>
        <!--[if gte mso 9]>
        <xml>
          <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
            <w:DoNotOptimizeForBrowser/>
          </w:WordDocument>
        </xml>
        <![endif]-->
      </head>
      <body style="font-family:Arial,sans-serif;padding:20px;line-height:1.5;">
        <div style="text-align:center;margin-bottom:30px;">
          <h1 style="color:#1e1b4b;margin-bottom:5px;font-size:20px;">BÁO CÁO TỔNG QUAN LỚP HỌC HẠNH PHÚC</h1>
          <p style="color:#64748b;font-size:12px;margin:0;">Thời gian xuất báo cáo: ${new Date().toLocaleTimeString('vi-VN')} ngày ${new Date().toLocaleDateString('vi-VN')}</p>
        </div>

        <h2 style="color:#4f46e5;font-size:14px;border-bottom:2px solid #e2e8f0;padding-bottom:5px;margin-top:20px;">I. SƠ ĐỒ CHỖ NGỒI HIỆN TẠI (BUDDY SYSTEM)</h2>
        ${seatingTableHtml}

        <h2 style="color:#4f46e5;font-size:14px;border-bottom:2px solid #e2e8f0;padding-bottom:5px;margin-top:30px;">II. DANH SÁCH CHI TIẾT HỌC SINH & CHỈ SỐ</h2>
        ${studentsTableHtml}

        <h2 style="color:#4f46e5;font-size:14px;border-bottom:2px solid #e2e8f0;padding-bottom:5px;margin-top:30px;">III. TIẾN TRÌNH GIÁO ÁN ĐÃ THIẾT KẾ</h2>
        ${lessonsListHtml}

        <div style="margin-top:40px;border-top:1px solid #cbd5e1;padding-top:10px;text-align:right;font-size:10px;color:#94a3b8;">
          Xuất từ hệ thống QUẢN LÝ LỚP HỌC thông minh AI Core
        </div>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff' + docHtml], {
      type: 'application/msword;charset=utf-8'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Bao_cao_lop_hoc_${new Date().toISOString().slice(0,10)}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans" id="applet-container">
      
      {/* EXTREMELY POLISHED EDGE HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm" id="main-header">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <Sparkles className="w-5.5 h-5.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">QUẢN LÝ LỚP HỌC</h1>
                <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                  Local AI Core Active
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Hệ thống phân tích sơ đồ lớp học, lộ trình gamification & Well-being thông minh</p>
            </div>
          </div>

          {/* Quick Realtime KPI Stats bar */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <div className="px-3 py-1">
                <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold">
                  <Heart className="w-3.5 h-3.5 text-rose-500" />
                  Chỉ số Well-being
                </div>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-base font-bold text-slate-900">{averageWellBeing}%</span>
                  <span className="text-[10px] text-emerald-600 font-bold">Vui vẻ</span>
                </div>
              </div>

              <div className="px-3 py-1 border-l border-slate-200">
                <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold">
                  <Users className="w-3.5 h-3.5 text-indigo-500" />
                  Chuyên cần hôm nay
                </div>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-base font-bold text-slate-900">{attendanceRate}%</span>
                  <span className="text-[10px] text-indigo-600 font-bold">Có mặt</span>
                </div>
              </div>

              <div className="px-3 py-1 border-l border-slate-200">
                <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold">
                  <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  Nhiệm vụ Quests
                </div>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-base font-bold text-slate-900">{totalCompletedQuests}</span>
                  <span className="text-[10px] text-slate-400">hoàn tất</span>
                </div>
              </div>

              <div className="px-3 py-1 border-l border-slate-200">
                <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold">
                  <Shield className="w-3.5 h-3.5 text-emerald-500" />
                  Chuẩn quốc tế
                </div>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-xs font-bold text-slate-700">GDPR / AI Ethics</span>
                </div>
              </div>
            </div>
            
            {/* Settings Button to open Key & Model Config */}
            <button 
              onClick={() => setIsKeyModalOpen(true)}
              className="flex flex-col items-center sm:items-end justify-center text-center sm:text-right border border-slate-200 hover:border-indigo-200 bg-white hover:bg-slate-50 p-2 px-3.5 rounded-xl transition-all cursor-pointer select-none self-stretch sm:self-auto group"
            >
              <span className="text-xs font-extrabold text-indigo-600 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500 group-hover:scale-110 transition-transform animate-pulse" />
                Cấu hình AI Key
              </span>
              <span className="text-[9px] text-red-600 font-extrabold tracking-tight animate-pulse mt-0.5">
                * Lấy API key để sử dụng app
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* DETECT DANGEROUS EMOTIONAL DROPS BEFORE THEY ARISE */}
      {students.some(s => s.happinessScore < 60) && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 sm:px-6 lg:px-8 text-xs font-medium flex items-center justify-between gap-4 animate-pulse">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>
              <strong>Phát hiện chỉ số Hạnh phúc giảm sâu dưới ngưỡng 60%</strong> ở học sinh:{" "}
              {students.filter(s => s.happinessScore < 60).map(s => (
                <span key={s.id} className="bg-amber-100 text-amber-800 rounded px-1.5 py-0.5 mx-1 font-bold">
                  {s.name} ({s.happinessScore}%)
                </span>
              ))}
              - Cảm xúc không ổn định có thể ảnh hưởng nặng tới hấp thu học thuật.
            </span>
          </div>
          <button 
            onClick={() => handleQuickPrompt(`Xử lý khẩn cấp khủng hoảng Well-being cho học sinh: ${students.filter(s => s.happinessScore < 60).map(s => s.name).join(", ")}`)}
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-3 py-1 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3 h-3" /> Chữa lành & Tư vấn khẩn cấp
          </button>
        </div>
      )}

      {/* TWO-COLUMN STRATEGIC GRID */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6" id="dashboard-main">
        
        {/* LEFT COLUMN: ACTIVE WORKSPACE AND MANAGEMENT (Tabbed View) - 7 cols */}
        <section className="lg:col-span-7 flex flex-col gap-6" id="workspace-section">
          
          {/* TABS SELECTOR */}
          <div className="bg-white p-1 rounded-xl border border-slate-200 flex justify-between gap-1 shadow-sm">
            <button
              onClick={() => setActiveTab("seating")}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === "seating" 
                  ? "bg-slate-900 text-white shadow" 
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Users className="w-4 h-4" />
              Sơ đồ Buddy Lớp
            </button>
            <button
              onClick={() => setActiveTab("skills")}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === "skills" 
                  ? "bg-slate-900 text-white shadow" 
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Compass className="w-4 h-4" />
              Cây Kỹ Năng
            </button>
            <button
              onClick={() => setActiveTab("lessons")}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === "lessons" 
                  ? "bg-slate-900 text-white shadow" 
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Giáo Án & Quests
            </button>
            <button
              onClick={() => setActiveTab("wellbeing")}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === "wellbeing" 
                  ? "bg-slate-900 text-white shadow" 
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Heart className="w-4 h-4" />
              Khảo Sát Tâm Lý
            </button>
          </div>

          {/* TAB CONTENT PANEL */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 flex-1 min-h-[480px]">
            
            {/* TAB 1: DYNAMIC SEATING CHART WITH BUDDY SYSTEM */}
            {activeTab === "seating" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Sơ Đồ Học Tập Động (Heuristic Buddy Match)</h3>
                    <p className="text-xs text-slate-500">
                      Ghép cặp tự động: Trình độ giỏi (4-5) kèm cặp hỗ trợ các bạn hiếu động/khó tập trung (1-2) hoặc có học lực yếu hơn.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 self-start sm:self-center">
                    <button
                      onClick={handleOptimizeSeating}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center justify-center gap-1.5 shadow-sm shadow-indigo-100 active:scale-95 transition-all cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" />
                      AI Tối Ưu Sơ Đồ
                    </button>
                    <button
                      onClick={handleExportToWord}
                      className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center justify-center gap-1.5 shadow-sm shadow-blue-100 active:scale-95 transition-all cursor-pointer"
                      title="Tải báo cáo kết quả lớp học & sơ đồ ghế ngồi về định dạng Word (.doc)"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Xuất Báo Cáo Word
                    </button>
                    <button
                      onClick={handleResetData}
                      className="bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 text-xs font-bold px-3 py-2 rounded-lg flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer"
                      title="Đặt lại toàn bộ dữ liệu lớp học về mặc định"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Đặt lại Dữ liệu
                    </button>
                  </div>
                </div>

                {/* GOOGLE SHEETS SYNC CONTROL PANEL */}
                <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-4 shadow-sm text-xs space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white shadow-sm flex-shrink-0">
                        <Users className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                          Kết nối Danh sách Lớp trực tuyến
                          {lastSyncTime && !syncError && (
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" title="Đang đồng bộ trực tuyến" />
                          )}
                        </h4>
                        <p className="text-[10px] text-slate-500 font-medium">
                          Đồng bộ hóa trực tiếp thông tin học sinh từ Google Sheet công khai
                        </p>
                      </div>
                    </div>
                    
                    <a
                      href="https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKv1aMbcptRYs4pyPwvGEFiLk8GgA/edit?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-emerald-700 hover:text-emerald-800 font-bold flex items-center gap-1 bg-white border border-emerald-200 px-2 py-1 rounded-lg hover:shadow-xs transition-all self-start sm:self-center"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Xem file mẫu Google Sheet
                    </a>
                  </div>

                  <div className="flex flex-col md:flex-row gap-2.5 items-stretch md:items-center">
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        value={sheetUrl}
                        onChange={(e) => setSheetUrl(e.target.value)}
                        placeholder="Dán link Google Sheet chia sẻ hoặc link xuất bản CSV..."
                        className="w-full bg-white border border-slate-300 rounded-lg pl-3 pr-8 py-1.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none text-slate-800"
                      />
                      {sheetUrl && (
                        <button
                          onClick={() => setSheetUrl("")}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold border-none bg-transparent cursor-pointer text-xs"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => fetchAndSyncGoogleSheet(sheetUrl)}
                        disabled={isSyncing || !sheetUrl.trim()}
                        className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold text-xs px-4 py-1.5 rounded-lg transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
                        {isSyncing ? "Đang đồng bộ..." : "Đồng bộ ngay"}
                      </button>

                      <label className="flex items-center gap-1.5 cursor-pointer bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-xs hover:bg-slate-50 transition-colors select-none">
                        <input
                          type="checkbox"
                          checked={isAutoSync}
                          onChange={(e) => setIsAutoSync(e.target.checked)}
                          className="accent-emerald-600 w-3.5 h-3.5 rounded"
                        />
                        <span className="font-semibold text-slate-700">Tự động (30s)</span>
                      </label>
                    </div>
                  </div>

                  {syncError && (
                    <div className="text-[10px] bg-rose-50 text-rose-800 border border-rose-100 p-2 rounded-lg font-medium">
                      ⚠️ {syncError}
                    </div>
                  )}

                  {lastSyncTime && !syncError && (
                    <div className="text-[10px] text-emerald-800 font-semibold flex items-center gap-1">
                      ✓ Đồng bộ thành công {students.length} học sinh lúc {lastSyncTime}
                    </div>
                  )}
                  
                  <div className="text-[10px] text-slate-500 leading-normal border-t border-emerald-100/50 pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span>💡 <strong>Mẹo:</strong> Hãy đảm bảo sheet đã được cài đặt quyền <em>"Bất kỳ ai có liên kết đều có thể xem"</em> hoặc <em>"Xuất bản lên web"</em>.</span>
                    <button 
                      onClick={() => setSheetUrl("https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKv1aMbcptRYs4pyPwvGEFiLk8GgA/edit?usp=sharing")}
                      className="text-indigo-600 hover:text-indigo-800 font-bold border-none bg-transparent cursor-pointer p-0 text-left text-[10px]"
                    >
                      Dùng Sheet mẫu của hệ thống
                    </button>
                  </div>
                </div>

                {/* THE CLASSROOM MAIN STAGE GRID */}
                <div className="bg-slate-100 p-4 rounded-xl border border-slate-200">
                  <div className="w-full bg-slate-300 py-1.5 rounded text-center text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-6">
                    BÀN GIÁO VIÊN & BẢNG ĐEN CHỮA ĐỀ
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    {[...students]
                      .sort((a, b) => (a.seatRow * 4 + a.seatCol) - (b.seatRow * 4 + b.seatCol))
                      .map((student) => {
                        const isStruggling = student.academicLevel <= 2;
                        const isDistracted = student.behaviorLevel <= 2;
                        const isSelected = selectedStudent?.id === student.id;

                        return (
                          <div
                            key={student.id}
                            onClick={() => setSelectedStudent(student)}
                            className={`relative cursor-pointer p-2.5 rounded-xl border text-center transition-all bg-white hover:shadow-md ${
                              isSelected 
                                ? "ring-2 ring-indigo-600 border-indigo-600 bg-indigo-50/50" 
                                : "border-slate-200"
                            }`}
                          >
                            {/* Alert badges */}
                            <div className="absolute top-1 right-1 flex gap-0.5">
                              {isStruggling && (
                                <span className="w-2 h-2 bg-rose-500 rounded-full" title="Học học kém - Cần Buddy bồi dưỡng" />
                              )}
                              {isDistracted && (
                                <span className="w-2 h-2 bg-amber-500 rounded-full" title="Hiếu động / Dễ mất tập trung" />
                              )}
                              {student.happinessScore < 60 && (
                                <span className="w-2.5 h-2.5 bg-red-600 text-[8px] flex items-center justify-center text-white rounded-full font-bold animate-ping" title="Well-being Alert Drop!">
                                  ⚠️
                                </span>
                              )}
                            </div>

                            <div className="text-xl mb-1">{student.avatarSeed}</div>
                            <div className="font-bold text-[11px] text-slate-800 line-clamp-1">{student.name}</div>
                            
                            <div className="mt-1 flex items-center justify-center gap-1.5">
                              <span className="text-[9px] bg-slate-100 px-1 py-0.2 rounded font-medium text-slate-600">
                                L.{student.academicLevel}
                              </span>
                              <span className="text-[9px] bg-emerald-50 px-1 py-0.2 rounded font-medium text-emerald-700">
                                😊{student.happinessScore}%
                              </span>
                            </div>

                            {/* Attendance indicator dots */}
                            <div className="mt-1.5 flex items-center justify-center gap-1.5">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  cycleAttendance(student.id);
                                }}
                                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold ${
                                  student.attendance === "present"
                                    ? "bg-emerald-500 text-white"
                                    : student.attendance === "absent"
                                    ? "bg-rose-500 text-white"
                                    : "bg-amber-400 text-slate-900"
                                }`}
                                title="Tình trạng chuyên cần (Nhấp liên tục để đổi)"
                              >
                                {student.attendance === "present" ? "✓" : student.attendance === "absent" ? "✕" : "P"}
                              </button>
                              <span className="text-[8px] text-slate-400 font-semibold uppercase">
                                {student.attendance === "present" ? "Có mặt" : student.attendance === "absent" ? "Vắng" : "Có phép"}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* VISUAL BUDDY GUIDELINE EXPLANATION */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-rose-500 rounded-full" />
                    <span className="text-slate-600 font-medium">Hỗ trợ Học thuật (Lớp 1-2)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-amber-500 rounded-full" />
                    <span className="text-slate-600 font-medium">Cải thiện Hành vi / Tập trung</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-emerald-500 rounded-full" />
                    <span className="text-slate-600 font-medium">Đủ chỉ tiêu chuyên cần</span>
                  </div>
                  <div className="bg-white px-2 py-1 rounded text-[10px] text-indigo-700 border border-indigo-100 font-bold">
                    🚀 Thích ứng thông minh với 1 chạm AI
                  </div>
                </div>

                {/* SELECTION DETAIL PANEL CARD */}
                {selectedStudent && (
                  <div className="bg-slate-50 p-4 rounded-xl border border-indigo-100 text-xs">
                    <div className="flex items-center justify-between border-b border-indigo-100 pb-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{selectedStudent.avatarSeed}</span>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{selectedStudent.name}</h4>
                          <p className="text-[10px] text-slate-500 font-semibold uppercase">ID: {selectedStudent.id}</p>
                        </div>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase ${
                        selectedStudent.happinessScore >= 80 
                          ? "bg-emerald-100 text-emerald-800" 
                          : selectedStudent.happinessScore >= 60 
                          ? "bg-amber-100 text-amber-800" 
                          : "bg-rose-100 text-rose-800 animate-pulse"
                      }`}>
                        Well-being Index: {selectedStudent.happinessScore}%
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Sub-card 1: Skill indicators */}
                      <div>
                        <h5 className="font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                          <Compass className="w-3.5 h-3.5 text-indigo-500" />
                          Tiến Độ Kỹ Năng
                        </h5>
                        <div className="space-y-1.5">
                          <div>
                            <div className="flex justify-between text-[10px] mb-0.5">
                              <span>Toán học</span>
                              <span className="font-bold">{selectedStudent.skills.math}%</span>
                            </div>
                            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-indigo-600 h-1.5" style={{ width: `${selectedStudent.skills.math}%` }} />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-[10px] mb-0.5">
                              <span>Ngôn ngữ</span>
                              <span className="font-bold">{selectedStudent.skills.language}%</span>
                            </div>
                            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-emerald-600 h-1.5" style={{ width: `${selectedStudent.skills.language}%` }} />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-[10px] mb-0.5">
                              <span>Khoa học</span>
                              <span className="font-bold">{selectedStudent.skills.science}%</span>
                            </div>
                            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-amber-500 h-1.5" style={{ width: `${selectedStudent.skills.science}%` }} />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Sub-card 2: Academic & Grades context */}
                      <div className="border-l border-slate-200 pl-4">
                        <h5 className="font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
                          Nhật Ký Học Thuật
                        </h5>
                        <table className="w-full text-[10px]">
                          <tbody>
                            <tr className="border-b border-slate-200 py-1">
                              <td className="text-slate-500">Giữa kỳ:</td>
                              <td className="font-bold text-right">{selectedStudent.grades.midterm !== null ? `${selectedStudent.grades.midterm}/10` : "Chưa nhập"}</td>
                            </tr>
                            <tr className="border-b border-slate-200 py-1">
                              <td className="text-slate-500">Cuối kỳ:</td>
                              <td className="font-bold text-right">{selectedStudent.grades.final !== null ? `${selectedStudent.grades.final}/10` : "Chưa hoàn tất"}</td>
                            </tr>
                            <tr className="border-b border-slate-200 py-1">
                              <td className="text-slate-500">BÀI TẬP VỀ NHÀ:</td>
                              <td className="font-bold text-right text-indigo-600">{selectedStudent.grades.homework ? `${selectedStudent.grades.homework}/10` : "Thiếu bài"}</td>
                            </tr>
                          </tbody>
                        </table>
                        <div className="mt-2 text-[10px] bg-indigo-50 text-indigo-800 p-1 rounded font-medium">
                          Xử lý hành vi: {selectedStudent.behaviorLevel === 5 ? "Rất tập trung, gương mẫu" : selectedStudent.behaviorLevel >= 3 ? "Tương đối ổn định" : "Cần xếp buddy bồi dưỡng kèm cặp tích cực"}
                        </div>
                      </div>

                      {/* Sub-card 3: Action center & Well-being Trends */}
                      <div className="border-l border-slate-200 pl-4 flex flex-col justify-between">
                        <div>
                          <h5 className="font-bold text-slate-700 mb-1 flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 text-rose-500" />
                            Biểu Đồ Sức Khỏe Tinh Thần
                          </h5>
                          <div className="flex items-center gap-1.5">
                            {selectedStudent.wellBeingHistory[4] > selectedStudent.wellBeingHistory[0] ? (
                              <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <TrendingDown className="w-3.5 h-3.5 text-rose-600" />
                            )}
                            <span className="font-bold text-slate-800 text-[10px]">
                              Chiều hướng 5 ngày qua: {selectedStudent.wellBeingHistory.join(" → ")}
                            </span>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-col gap-1.5">
                          <div className="flex gap-1">
                            <button
                              onClick={() => handleQuickPrompt(`Thiết kế kế hoạch can thiệp bồi dưỡng Toán Học mục tiêu kéo điểm cho học sinh ${selectedStudent.name}`)}
                              className="flex-1 bg-white hover:bg-slate-100 text-indigo-700 border border-indigo-200 font-bold p-1 py-1.5 rounded-md transition-colors cursor-pointer text-[9px]"
                            >
                              Học thuật AI
                            </button>
                            <button
                              onClick={() => handleQuickPrompt(`Gợi ý phương án giải quyết sức khỏe tinh thần và trò chuyện chuyên biệt với học sinh ${selectedStudent.name} khi chỉ số Well-being là ${selectedStudent.happinessScore}%`)}
                              className="flex-1 bg-white hover:bg-slate-100 text-rose-700 border border-rose-200 font-bold p-1 py-1.5 rounded-md transition-colors cursor-pointer text-[9px]"
                            >
                              Tâm lý học AI
                            </button>
                          </div>
                          <div className="flex gap-1 border-t border-slate-200 pt-1.5">
                            <button
                              onClick={() => handleGenerateAICustomContent("quiz", selectedStudent)}
                              className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 font-bold p-1 py-1.5 rounded-md transition-colors cursor-pointer text-[9px] flex items-center justify-center gap-1"
                            >
                              ✨ Tạo đề ôn tập AI
                            </button>
                            <button
                              onClick={() => handleGenerateAICustomContent("parent_letter", selectedStudent)}
                              className="flex-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold p-1 py-1.5 rounded-md transition-colors cursor-pointer text-[9px] flex items-center justify-center gap-1"
                            >
                              ✉️ Thư phụ huynh AI
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                )}

              </div>
            )}

            {/* TAB 2: ACADEMIC SKILL TREE GAMIFICATION */}
            {activeTab === "skills" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Kiến Trúc Cây Kỹ Năng Giáo Dục (Academic Skill Tree Map)</h3>
                  <p className="text-xs text-slate-500">
                    Sắp xếp theo dạng rẽ nhánh liên thông (Prerequisites). Ghi nhận thành tựu học thuật trực quan qua Gamification.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Skill Branch 1: Math & Science */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-3">
                    <h4 className="font-bold text-xs text-slate-700 border-b border-slate-200 pb-1.5 flex items-center justify-between">
                      <span>📐 Toán học & Khoa học ứng dụng</span>
                      <span className="text-[10px] text-indigo-600 font-extrabold uppercase">Cành Học thuật tự nhiên</span>
                    </h4>

                    <div className="space-y-2">
                      {skills.filter(s => s.subject === "math" || s.subject === "science").map(sk => {
                        const isUnlocked = sk.unlocked || sk.prerequisites.every(prereq => {
                          const parent = skills.find(p => p.id === prereq);
                          return parent && parent.completedCount > 0;
                        });

                        return (
                          <div 
                            key={sk.id}
                            className={`p-2.5 rounded-lg border transition-all ${
                              isUnlocked 
                                ? "bg-white border-indigo-100 shadow-sm" 
                                : "bg-slate-100/50 border-slate-200 opacity-60"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                                  {sk.subject === "math" ? "📐" : "🧪"} {sk.name}
                                  {isUnlocked && <span className="text-[9px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-1.5 py-0.2 rounded">+ {sk.points} XP</span>}
                                </span>
                                <p className="text-[10px] text-slate-500 mt-1">{sk.description}</p>
                              </div>
                              
                              <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded font-bold text-indigo-800">
                                HS đạt: {sk.completedCount}
                              </span>
                            </div>

                            {/* Prerequisites connector line */}
                            {sk.prerequisites.length > 0 && (
                              <div className="mt-1 flex items-center gap-1 text-[9px] text-slate-400 font-medium">
                                <ChevronRight className="w-3 h-3 text-indigo-400" />
                                <span>yêu cầu liên thông: {sk.prerequisites.map(p => skills.find(x => x.id === p)?.name).join(", ")}</span>
                              </div>
                            )}

                            {/* Give skill credit to selected student action */}
                            {selectedStudent && isUnlocked && (
                              <div className="mt-2 text-right">
                                <button
                                  onClick={() => completeSkillForStudent(selectedStudent.id, sk.id, sk.subject)}
                                  className="text-[9px] bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 px-2 py-0.5 rounded font-extrabold cursor-pointer transition-colors"
                                >
                                  Phê chuẩn cho {selectedStudent.name}
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Skill Branch 2: Language & Soft Skills */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-3">
                    <h4 className="font-bold text-xs text-slate-700 border-b border-slate-200 pb-1.5 flex items-center justify-between">
                      <span>💬 Ngôn ngữ & Kỹ năng xã hội (Soft Skills)</span>
                      <span className="text-[10px] text-emerald-600 font-extrabold uppercase">Cành Xúc cảm sáng tạo</span>
                    </h4>

                    <div className="space-y-2">
                      {skills.filter(s => s.subject === "language" || s.subject === "softSkills").map(sk => {
                        const isUnlocked = sk.unlocked || sk.prerequisites.every(prereq => {
                          const parent = skills.find(p => p.id === prereq);
                          return parent && parent.completedCount > 0;
                        });

                        return (
                          <div 
                            key={sk.id}
                            className={`p-2.5 rounded-lg border transition-all ${
                              isUnlocked 
                                ? "bg-white border-emerald-100 shadow-sm" 
                                : "bg-slate-100/50 border-slate-200 opacity-60"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                                  {sk.subject === "language" ? "💬" : "🤝"} {sk.name}
                                  {isUnlocked && <span className="text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-1.5 py-0.2 rounded">+ {sk.points} XP</span>}
                                </span>
                                <p className="text-[10px] text-slate-500 mt-1">{sk.description}</p>
                              </div>
                              
                              <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded font-bold text-emerald-800">
                                HS đạt: {sk.completedCount}
                              </span>
                            </div>

                            {/* Prerequisites connector line */}
                            {sk.prerequisites.length > 0 && (
                              <div className="mt-1 flex items-center gap-1 text-[9px] text-slate-400 font-medium">
                                <ChevronRight className="w-3 h-3 text-emerald-400" />
                                <span>yêu cầu liên thông: {sk.prerequisites.map(p => skills.find(x => x.id === p)?.name).join(", ")}</span>
                              </div>
                            )}

                            {/* Give skill credit to selected student action */}
                            {selectedStudent && isUnlocked && (
                              <div className="mt-2 text-right">
                                <button
                                  onClick={() => completeSkillForStudent(selectedStudent.id, sk.id, sk.subject)}
                                  className="text-[9px] bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded font-extrabold cursor-pointer transition-colors"
                                >
                                  Phê chuẩn cho {selectedStudent.name}
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* VISUAL COMPASS NOTIFICATION */}
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 text-xs flex gap-3 text-indigo-900">
                  <Zap className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold">Đề xuất kiến trúc Gamification:</h5>
                    <p className="mt-0.5 text-slate-600 leading-relaxed">
                      Sử dụng hệ thống "Huy hiệu" dựa trên việc hoàn thiện toàn bộ các nhánh kỹ năng. Ví dụ hoàn thiện nhánh 📐 nhận huy hiệu <strong>"Đại văn hào tương lai"</strong>. Đừng quên click phê chuẩn để cộng điểm cho học sinh bạn chọn.
                    </p>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 3: LESSON PLAN GENERATOR & GRAPHIC QUESTS */}
            {activeTab === "lessons" && (
              <div className="space-y-6">
                
                {/* PART 1: SOẠN GIÁO ÁN ĐIỆN TỬ */}
                <div className="border-b border-slate-150 pb-5">
                  <h3 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider mb-3">Soạn bài giảng số (Moodle / Canvas-ready)</h3>
                  
                  <form onSubmit={handleAddLesson} className="grid grid-cols-1 md:grid-cols-3 gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Tên bài học</label>
                      <input 
                        type="text" 
                        value={newLessonTitle}
                        onChange={(e) => setNewLessonTitle(e.target.value)}
                        placeholder="Ví dụ: Lượng tử ánh sáng khúc xạ hoặc Cách tả cảnh rực rỡ..."
                        className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Phân hệ</label>
                      <select 
                        value={newLessonSubject}
                        onChange={(e) => setNewLessonSubject(e.target.value as any)}
                        className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      >
                        <option value="math">Toán Học 📐</option>
                        <option value="language">Ngôn ngữ 💬</option>
                        <option value="science">Khoa Học 🧪</option>
                        <option value="softSkills">Kỹ năng xã hội 🤝</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Mục tiêu đầu ra</label>
                      <input 
                        type="text" 
                        value={newLessonGoal}
                        onChange={(e) => setNewLessonGoal(e.target.value)}
                        placeholder="Nêu ngắn gọn kiến thức cần nhận thức được sau tiết học..."
                        className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Tạo bài thảo luận AI
                      </button>
                    </div>
                  </form>

                  {/* List of lesson plans */}
                  <div className="mt-3 space-y-2">
                    {lessons.map(lp => (
                      <div key={lp.id} className="p-3 bg-white border border-slate-200 rounded-lg shadow-xs flex items-start justify-between gap-3 text-xs">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">{lp.title}</span>
                            <span className={`px-2 py-0.2 rounded-full font-bold text-[9px] uppercase ${
                              lp.subject === "math" ? "bg-indigo-100 text-indigo-800" :
                              lp.subject === "language" ? "bg-emerald-100 text-emerald-800" :
                              lp.subject === "science" ? "bg-sky-100 text-sky-800" :
                              "bg-amber-100 text-amber-800"
                            }`}>
                              {lp.subject}
                            </span>
                          </div>
                          <p className="text-slate-500 text-[10px] mt-1"><strong className="text-slate-600">Đầu ra:</strong> {lp.objective}</p>
                          <p className="text-slate-500 text-[10px]"><strong className="text-indigo-600">Gamification ẩn tàng:</strong> {lp.gamificationElement}</p>
                        </div>
                        <button
                          onClick={() => {
                            setLessons(prev => prev.map(x => x.id === lp.id ? { ...x, isCompleted: !x.isCompleted } : x));
                          }}
                          className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center border ${
                            lp.isCompleted 
                              ? "bg-indigo-600 border-indigo-600 text-white" 
                              : "border-slate-300 text-slate-400 hover:border-indigo-600"
                          } transition-colors cursor-pointer`}
                          title="Hoàn thành tiết giảng"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* PART 2: THE ACTIVE CLASSROOM QUEST LIST */}
                <div>
                  <h3 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider mb-2">Hệ thống Nhiệm vụ (Quest Gamification)</h3>
                  
                  <div className="space-y-2">
                    {quests.map(q => {
                      const isPreSelected = q.assignedTo !== "all";
                      const studentName = isPreSelected ? students.find(s => s.id === q.assignedTo)?.name : "Cả lớp";

                      return (
                        <div key={q.id} className="p-3 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/60 rounded-xl text-xs flex justify-between items-start gap-4">
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-lg">🏆</span>
                              <span className="font-bold text-amber-950 text-sm">{q.title}</span>
                              <span className="bg-amber-200 text-amber-900 border border-amber-300 font-extrabold px-1.5 py-0.2 rounded text-[9px]">
                                + {q.xpAward} XP
                              </span>
                              <span className="bg-slate-100 text-slate-700 text-[9px] px-1.5 py-0.2 rounded border">
                                Giao cho: <strong className="text-slate-900">{studentName}</strong>
                              </span>
                            </div>
                            <p className="text-[11px] text-amber-900/80 mt-1">{q.description}</p>
                          </div>

                          <button
                            onClick={() => {
                              // toggle quest completed status
                              setQuests(prev => prev.map(x => x.id === q.id ? { ...x, completed: !x.completed } : x));
                            }}
                            className={`flex-shrink-0 px-3 py-1 rounded-md text-[10px] font-bold ${
                              q.completed 
                                ? "bg-emerald-600 text-white" 
                                : "bg-amber-600 hover:bg-amber-700 text-white"
                            } transition-colors cursor-pointer`}
                          >
                            {q.completed ? "Hoàn tất ✓" : "Duyệt thưởng"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 4: WELL-BEING & CONTINUOUS EMISSIONS surveys */}
            {activeTab === "wellbeing" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Tính toán Chỉ số Hạnh phúc (Well-being Index Sensor)</h3>
                  <p className="text-xs text-slate-500">
                    Được tích hợp thông qua phương pháp Pulse emotionally check-in nhanh chỉ trong 5 giây. Đảm bảo sức khỏe tinh thần bền vững cho học sinh.
                  </p>
                </div>

                {/* THE SIMULATION PULSE SURVEY PANEL */}
                <div className="bg-radial from-slate-50 to-slate-100 p-4 rounded-xl border border-slate-200 text-center">
                  <h4 className="font-bold text-xs text-slate-700 tracking-wider mb-2 uppercase">Lấy phiếu khảo sát cảm xúc trực quan khẩn cấp</h4>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
                    Chọn cảm xúc chung của lớp ngày hôm nay để tự động cập nhật hệ thống trọng số well-being của toàn bộ học sinh.
                  </p>

                  <div className="flex gap-4 justify-center items-center">
                    <button
                      onClick={() => handlePulseSurvey("happy")}
                      className={`text-3xl p-3 bg-white hover:bg-emerald-50 rounded-2xl border transition-all cursor-pointer active:scale-95 ${
                        quickPollVote === "happy" ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-200" : "border-slate-200 shadow-sm"
                      }`}
                      title="Lớp ngập tiếng cười, năng lượng cao (Tăng Well-being)"
                    >
                      😊
                      <span className="block text-[10px] font-bold text-emerald-800 mt-1 uppercase">Hào hứng</span>
                    </button>

                    <button
                      onClick={() => handlePulseSurvey("neutral")}
                      className={`text-3xl p-3 bg-white hover:bg-indigo-50 rounded-2xl border transition-all cursor-pointer active:scale-95 ${
                        quickPollVote === "neutral" ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200" : "border-slate-200 shadow-sm"
                      }`}
                      title="Lớp bình thâm trầm, tiếp thu vừa phải"
                    >
                      😐
                      <span className="block text-[10px] font-bold text-indigo-800 mt-1 uppercase">Ổn định</span>
                    </button>

                    <button
                      onClick={() => handlePulseSurvey("sad")}
                      className={`text-3xl p-3 bg-white hover:bg-rose-50 rounded-2xl border transition-all cursor-pointer active:scale-95 ${
                        quickPollVote === "sad" ? "border-rose-500 bg-rose-50 ring-2 ring-rose-200" : "border-slate-200 shadow-sm"
                      }`}
                      title="Áp lực cao, uể oải, mất phương hướng (Báo động sớm)"
                    >
                      😰
                      <span className="block text-[10px] font-bold text-rose-800 mt-1 uppercase">Uể oải</span>
                    </button>
                  </div>
                </div>

                {/* HISTORICAL SENTIMENT RADAR PANEL */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 text-xs">
                  <h4 className="font-bold text-slate-800 flex items-center justify-between">
                    <span>Thống kê xu hướng suy giảm chỉ số Well-being</span>
                    <span className="bg-rose-100 text-rose-800 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">Cảnh báo trầm cảm</span>
                  </h4>

                  <div className="space-y-2">
                    {students.map(s => {
                      const isDropping = s.wellBeingHistory[4] < s.wellBeingHistory[0];
                      const statusColor = s.happinessScore >= 80 ? 'text-emerald-700' : s.happinessScore >= 60 ? 'text-amber-700' : 'text-rose-600 font-extrabold';
                      
                      return (
                        <div key={s.id} className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-100">
                          <div className="flex items-center gap-2">
                            <span>{s.avatarSeed}</span>
                            <span className="font-bold text-slate-800">{s.name}</span>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] text-slate-400">Xu hướng: {s.wellBeingHistory.join(" → ")}</span>
                            {isDropping ? (
                              <span className="text-rose-600 flex items-center gap-0.5 text-[10px] font-bold">
                                <TrendingDown className="w-3 h-3" /> Nghiêm trọng
                              </span>
                            ) : (
                              <span className="text-emerald-600 flex items-center gap-0.5 text-[10px] font-bold">
                                <TrendingUp className="w-3 h-3" /> Tăng tiến
                              </span>
                            )}
                            <span className={`w-12 text-right ${statusColor}`}>{s.happinessScore}%</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

          </div>

        </section>

        {/* RIGHT COLUMN: PERSISTENT AI EDTECH STRATEGIC CONSULTANT HUD - 5 cols */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-indigo-200 shadow-md flex flex-col min-h-[580px] overflow-hidden" id="advisor-section">
          
          {/* ADVISOR BRAND HEADER */}
          <div className="bg-indigo-900 text-white p-4 flex items-center justify-between border-b border-indigo-950">
            <div className="flex items-center gap-2.5">
              <div className="w-8.5 h-8.5 bg-indigo-750 rounded-lg flex items-center justify-center text-indigo-300">
                <Compass className="w-4.5 h-4.5 text-amber-400 animate-pulse" />
              </div>
              <div>
                <h3 className="font-bold text-xs tracking-wider uppercase text-indigo-200">Consultancy Engine</h3>
                <h2 className="text-sm font-black text-white">Trợ lý Lớp học AI</h2>
              </div>
            </div>

            <div className="bg-indigo-950/70 py-1 px-2.5 rounded-full border border-indigo-800/80 text-[10px] text-indigo-300 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-ping"></span>
              Gemini 3.5 Active
            </div>
          </div>

          {/* PERSISTENT REALTIME CONTEXT OVERVIEW BAR */}
          <div className="bg-indigo-50 border-b border-indigo-100 p-2.5 px-4 text-[11px] text-indigo-950 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1 font-bold">
              <Shield className="w-3.5 h-3.5 text-indigo-600" />
              Lập báo cáo 6 phân phần EdTech theo tiêu chuẩn
            </span>
            <span className="text-[10px] text-slate-500 font-medium">Bản quyền 2026</span>
          </div>

          {/* CHAT MESSAGES PANEL */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 max-h-[460px]" id="chat-messages-container">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col gap-1 max-w-[90%] ${
                  m.role === "user" ? "self-end ml-auto" : "self-start mr-auto"
                }`}
              >
                <div
                  className={`text-slate-400 text-[9px] font-bold uppercase ${
                    m.role === "user" ? "text-right" : "text-left"
                  }`}
                >
                  {m.role === "user" ? "Tham mưu từ Giáo viên" : "Kiến trúc sư số"} • {m.timestamp}
                </div>

                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed transform shadow-xs ${
                    m.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-white text-slate-800 border border-slate-200 rounded-bl-none font-medium"
                  }`}
                  style={{ whiteSpace: "pre-wrap" }}
                >
                  {/* Simplistic renderer for markdown formatting in system response to look gorgeous */}
                  {parseCustomStrategicFormat(m.text)}
                </div>
              </div>
            ))}

            {isLoadingChat && (
              <div className="flex flex-col gap-1 max-w-xs self-start">
                <span className="text-xs text-slate-400 animate-pulse font-bold">Đang mô phỏng tư vấn chiến lược...</span>
                <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-bl-none flex items-center gap-2">
                  <span className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
          </div>

          {/* QUICK PROMPT STRATEGIC CHIPS */}
          <div className="p-3 bg-white border-t border-slate-100">
            <div className="text-[10px] text-slate-400 font-bold uppercase mb-1.5 flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-500" /> Kịch bản Tham vấn thông minh
            </div>
            
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => handleQuickPrompt("Tư vấn sơ đồ buddy system giúp kéo điểm học sinh Lê Tuấn Kiệt hiếu động học lực yếu.")}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-semibold px-2.5 py-1 rounded-full transition-colors cursor-pointer border border-slate-200"
              >
                🤝 Buddies Kiệt hiếu động
              </button>
              <button
                onClick={() => handleQuickPrompt("Sự suy sụp Well-being của Nguyễn Khánh Vy (52%) xuất hiện từ đâu? Hãy thiết lập can thiệp sớm.")}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-semibold px-2.5 py-1 rounded-full transition-colors cursor-pointer border border-slate-200"
              >
                ❤️ Vy sụp Well-being (52%)
              </button>
              <button
                onClick={() => handleQuickPrompt("Tư vấn xây dựng rẽ nhánh Cây kỹ năng bổ trợ cho phân hệ Khoa học quang hợp quang học.")}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-semibold px-2.5 py-1 rounded-full transition-colors cursor-pointer border border-slate-200"
              >
                🌱 Cây kỹ năng nảy mầm
              </button>
              <button
                onClick={() => handleQuickPrompt("Làm sao để liên thông module hạnh phúc này qua API chuẩn Canvas/Moodle không giấy tờ?")}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-semibold px-2.5 py-1 rounded-full transition-colors cursor-pointer border border-slate-200"
              >
                🔌 Tích hợp LMS Canvas API
              </button>
            </div>
          </div>

          {/* INPUT FORM */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(inputValue);
            }}
            className="p-3 bg-slate-50 border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Hỏi Kiến trúc sư về chiến lược số..."
              className="flex-1 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800"
              disabled={isLoadingChat}
            />
            <button
              type="submit"
              disabled={isLoadingChat || !inputValue.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white p-2 rounded-xl transition-all aspect-square cursor-pointer flex items-center justify-center border-none shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </section>

      </main>

      {/* FOOTER COOPERATING GDPR STANDARDS */}
      <footer className="bg-slate-900 text-slate-400 py-6 px-4 border-t border-slate-950 mt-12 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
            <span>Đồng bộ hóa Thời gian thực: {new Date().toLocaleDateString('vi-VN')}</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-white transition-colors">Bảo mật thông tin GDPR trẻ em</a>
            <a href="#terms" className="hover:text-white transition-colors">Báo cáo API liên thông</a>
            <span className="text-slate-600">|</span>
            <span className="text-slate-500">Thiết kế bởi Hệ thống QUẢN LÝ LỚP HỌC Thông minh</span>
          </div>
        </div>
      </footer>

      {/* AI CUSTOM CONTENT MODAL */}
      <AnimatePresence>
        {aiModalContent.isOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[100] p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full overflow-hidden flex flex-col max-h-[85vh]"
            >
              <div className="bg-indigo-900 text-white p-4 flex items-center justify-between">
                <h3 className="font-bold text-sm">{aiModalContent.title}</h3>
                <button
                  onClick={() => setAiModalContent(prev => ({ ...prev, isOpen: false }))}
                  className="text-white hover:text-slate-200 text-sm font-bold border-none bg-transparent cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="p-5 flex-1 overflow-y-auto text-xs text-slate-700 leading-relaxed min-h-[150px]">
                {aiModalContent.isLoading ? (
                  <div className="flex flex-col items-center justify-center py-12 gap-3">
                    <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                    <span className="font-bold text-slate-500">Trí tuệ nhân tạo đang biên soạn...</span>
                  </div>
                ) : (
                  <div className="whitespace-pre-wrap bg-slate-50 p-4 rounded-xl border border-slate-200 font-medium">
                    {aiModalContent.text}
                  </div>
                )}
              </div>

              {!aiModalContent.isLoading && (
                <div className="bg-slate-50 p-3 px-5 border-t border-slate-200 flex justify-end gap-2">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(aiModalContent.text);
                      alert("Đã sao chép nội dung vào Clipboard!");
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer"
                  >
                    Sao chép nhanh
                  </button>
                  <button
                    onClick={() => setAiModalContent(prev => ({ ...prev, isOpen: false }))}
                    className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold px-4 py-2 rounded-lg cursor-pointer"
                  >
                    Đóng
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODEL & API KEY CONFIGURATION MODAL */}
      <AnimatePresence>
        {isKeyModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[101] p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full overflow-hidden flex flex-col"
            >
              <div className="bg-indigo-900 text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <h3 className="font-bold text-sm">Cấu hình Trí tuệ Nhân tạo (Gemini AI)</h3>
                </div>
                {apiKey && (
                  <button
                    onClick={() => setIsKeyModalOpen(false)}
                    className="text-white hover:text-slate-200 text-sm font-bold border-none bg-transparent cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="p-5 space-y-4 text-xs text-slate-700">
                <div className="bg-indigo-50 border border-indigo-100 p-3 rounded-xl leading-normal text-indigo-950 font-medium">
                  💡 <strong>Hướng dẫn:</strong> Ứng dụng này sử dụng các mô hình Gemini AI trực tiếp từ trình duyệt của bạn. Hãy truy cập trang <a href="https://aistudio.google.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-indigo-700 font-bold underline">Google AI Studio</a> để lấy API Key miễn phí và dán vào ô bên dưới.
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-slate-700">1. Chọn Model AI</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "gemini-3-flash-preview", label: "Gemini 3 Flash", desc: "Nhanh, mặc định" },
                      { id: "gemini-3-pro-preview", label: "Gemini 3 Pro", desc: "Thông minh cao" },
                      { id: "gemini-2.5-flash", label: "Gemini 2.5 Flash", desc: "Mẫu ổn định" }
                    ].map(model => (
                      <div
                        key={model.id}
                        onClick={() => setSelectedModel(model.id)}
                        className={`cursor-pointer p-2.5 rounded-xl border text-center transition-all ${
                          selectedModel === model.id
                            ? "border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-200 font-bold"
                            : "border-slate-200 bg-white hover:border-slate-350"
                        }`}
                      >
                        <div className="font-bold text-[10px] text-slate-900">{model.label}</div>
                        <div className="text-[8.5px] text-slate-500 font-medium mt-0.5">{model.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-slate-700">
                    2. Nhập Gemini API Key <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Dán API Key của bạn (AIzaSy...)"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none text-slate-800"
                  />
                </div>
              </div>

              <div className="bg-slate-50 p-3 px-5 border-t border-slate-200 flex justify-end gap-2">
                <button
                  onClick={() => {
                    if (!apiKey.trim()) {
                      alert("Vui lòng nhập API Key để tiếp tục sử dụng ứng dụng!");
                      return;
                    }
                    localStorage.setItem("classroom_api_key", apiKey.trim());
                    localStorage.setItem("classroom_ai_model", selectedModel);
                    setIsKeyModalOpen(false);
                    alert("Cấu hình AI thành công!");
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer w-full sm:w-auto"
                >
                  Lưu cấu hình
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Gorgeous parser for the customized 6-section strategic format returned by our advisor
function parseCustomStrategicFormat(text: string) {
  if (!text) return "";

  // Replace Markdown-like titles to look professional with colors
  let formatted = text;
  
  // Custom format matching our System Instruction 6 parts
  const sectionMapping = [
    { key: "Executive Summary", label: "📋 1. Executive Summary (Tóm lược điều hành)" },
    { key: "Core Feature Logic", label: "💡 2. Core Feature Logic (Logic tính năng cốt lõi)" },
    { key: "Implementation Strategy", label: "🚀 3. Implementation Strategy (Chiến lược triển khai)" },
    { key: "Integration & Scalability", label: "🔌 4. Integration & Scalability (Tích hợp & Mở rộng)" },
    { key: "Risk & Security Note", label: "🛡️ 5. Risk & Security Note (Lưu ý rủi ro & Bảo mật)" },
    { key: "Inspirational Closing", label: "✨ 6. Inspirational Closing (Lời kết truyền cảm hứng)" }
  ];

  sectionMapping.forEach(sec => {
    // Replace regardless of formatting variations (###, **, etc.)
    const regex1 = new RegExp(`(\\n|^)\\s*(\\*\\*|###)?[\\d\\.\\s]*${sec.key}.*?(\\*\\*|###)?`, "gi");
    formatted = formatted.replace(regex1, `$1\n\n###_SEC_START_###${sec.label}###_SEC_END_###`);
  });

  const lines = formatted.split("\n");
  return lines.map((line, i) => {
    if (line.includes("###_SEC_START_###")) {
      const sectionLabel = line.replace("###_SEC_START_###", "").replace("###_SEC_END_###", "");
      return (
        <div key={i} className="mt-4 first:mt-1 mb-2 bg-slate-900 text-amber-400 font-extrabold px-3 py-1.5 rounded-lg border-l-4 border-indigo-500 text-xs tracking-wider flex items-center justify-between shadow-xs">
          <span>{sectionLabel}</span>
        </div>
      );
    }
    
    // Check if bullet point or step to add nice indentation
    if (line.trim().startsWith("*") || line.trim().startsWith("-")) {
      return (
        <div key={i} className="pl-3.5 py-0.5 border-l border-slate-200 hover:border-indigo-400 transition-colors flex items-start gap-1 text-[11.5px] text-slate-700">
          <span className="text-xs text-indigo-500 mr-1">•</span>
          <span>{line.replace(/^[\s*-]+/, "")}</span>
        </div>
      );
    }

    if (line.trim() === "") return <div key={i} className="h-1.5" />;

    return <p key={i} className="text-[11.5px] leading-relaxed text-slate-600 font-medium">{line}</p>;
  });
}
