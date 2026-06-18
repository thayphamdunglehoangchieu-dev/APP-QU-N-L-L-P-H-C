import { Student, SkillNode, Quest, LessonPlan } from "./types";

export const initialStudents: Student[] = [
  {
    id: "std_1",
    name: "Nguyễn Minh Đức",
    academicLevel: 5,
    behaviorLevel: 5,
    happinessScore: 92,
    attendance: "present",
    avatarSeed: "👨‍🎓",
    skills: { math: 90, language: 85, science: 80, softSkills: 95 },
    grades: { midterm: 9.5, final: 9.8, homework: 10 },
    seatRow: 0,
    seatCol: 0,
    wellBeingHistory: [88, 90, 89, 91, 92]
  },
  {
    id: "std_2",
    name: "Phạm Bích Ngọc",
    academicLevel: 4,
    behaviorLevel: 4,
    happinessScore: 85,
    attendance: "present",
    avatarSeed: "👩‍🎓",
    skills: { math: 80, language: 90, science: 85, softSkills: 88 },
    grades: { midterm: 8.5, final: 9.0, homework: 9.5 },
    seatRow: 0,
    seatCol: 1,
    wellBeingHistory: [86, 84, 85, 83, 85]
  },
  {
    id: "std_3",
    name: "Lê Tuấn Kiệt",
    academicLevel: 2,
    behaviorLevel: 1, // Hyperactive / easily distracted - needs buddy next to strong study partners
    happinessScore: 78,
    attendance: "present",
    avatarSeed: "👦",
    skills: { math: 45, language: 50, science: 55, softSkills: 75 },
    grades: { midterm: 5.5, final: 6.0, homework: 7.0 },
    seatRow: 0,
    seatCol: 2,
    wellBeingHistory: [75, 76, 78, 74, 78]
  },
  {
    id: "std_4",
    name: "Nguyễn Khánh Vy",
    academicLevel: 5,
    behaviorLevel: 5,
    happinessScore: 52, // Drop alert! Needs wellness intervention
    attendance: "present",
    avatarSeed: "👩‍⚕️",
    skills: { math: 95, language: 92, science: 90, softSkills: 85 },
    grades: { midterm: 9.8, final: 9.6, homework: 10 },
    seatRow: 0,
    seatCol: 3,
    wellBeingHistory: [82, 75, 68, 60, 52] // Steady drop
  },
  {
    id: "std_5",
    name: "Đỗ Hoàng Long",
    academicLevel: 3,
    behaviorLevel: 2,
    happinessScore: 80,
    attendance: "present",
    avatarSeed: "🏃‍♂️",
    skills: { math: 65, language: 60, science: 70, softSkills: 82 },
    grades: { midterm: 7.0, final: 6.8, homework: 8.0 },
    seatRow: 1,
    seatCol: 0,
    wellBeingHistory: [80, 81, 79, 80, 80]
  },
  {
    id: "std_6",
    name: "Trần Minh Anh",
    academicLevel: 3,
    behaviorLevel: 4,
    happinessScore: 88,
    attendance: "present",
    avatarSeed: "🎨",
    skills: { math: 70, language: 82, science: 65, softSkills: 90 },
    grades: { midterm: 7.5, final: 8.0, homework: 8.5 },
    seatRow: 1,
    seatCol: 1,
    wellBeingHistory: [85, 87, 85, 88, 88]
  },
  {
    id: "std_7",
    name: "Vũ Tiến Dũng",
    academicLevel: 1, // Struggling academically - fits buddy system
    behaviorLevel: 3,
    happinessScore: 70,
    attendance: "present",
    avatarSeed: "⚽",
    skills: { math: 35, language: 42, science: 45, softSkills: 80 },
    grades: { midterm: 4.5, final: 5.0, homework: 6.5 },
    seatRow: 1,
    seatCol: 2,
    wellBeingHistory: [72, 70, 71, 68, 70]
  },
  {
    id: "std_8",
    name: "Phan Thanh Thảo",
    academicLevel: 4,
    behaviorLevel: 5,
    happinessScore: 94,
    attendance: "present",
    avatarSeed: "🌸",
    skills: { math: 78, language: 88, science: 82, softSkills: 95 },
    grades: { midterm: 8.2, final: 8.5, homework: 9.0 },
    seatRow: 1,
    seatCol: 3,
    wellBeingHistory: [92, 93, 95, 93, 94]
  },
  {
    id: "std_9",
    name: "Đặng Gia Bảo",
    academicLevel: 5,
    behaviorLevel: 3,
    happinessScore: 82,
    attendance: "excused", // Excused absence
    avatarSeed: "🧪",
    skills: { math: 92, language: 75, science: 98, softSkills: 78 },
    grades: { midterm: 9.0, final: 9.2, homework: 9.5 },
    seatRow: 2,
    seatCol: 0,
    wellBeingHistory: [80, 83, 81, 84, 82]
  },
  {
    id: "std_10",
    name: "Trịnh Mai Chi",
    academicLevel: 2,
    behaviorLevel: 4,
    happinessScore: 55, // Drop alert! Needs parent chat
    attendance: "present",
    avatarSeed: "📚",
    skills: { math: 55, language: 65, science: 50, softSkills: 72 },
    grades: { midterm: 6.0, final: 6.2, homework: 7.5 },
    seatRow: 2,
    seatCol: 1,
    wellBeingHistory: [68, 65, 60, 58, 55]
  },
  {
    id: "std_11",
    name: "Bùi Quang Huy",
    academicLevel: 3,
    behaviorLevel: 2,
    happinessScore: 76,
    attendance: "present",
    avatarSeed: "🧩",
    skills: { math: 68, language: 58, science: 72, softSkills: 68 },
    grades: { midterm: 6.8, final: 7.2, homework: 7.0 },
    seatRow: 2,
    seatCol: 2,
    wellBeingHistory: [75, 78, 76, 75, 76]
  },
  {
    id: "std_12",
    name: "Ngô Thùy Trang",
    academicLevel: 4,
    behaviorLevel: 3,
    happinessScore: 81,
    attendance: "absent", // Absent today
    avatarSeed: "🎒",
    skills: { math: 75, language: 80, science: 78, softSkills: 80 },
    grades: { midterm: 8.0, final: 8.2, homework: 8.5 },
    seatRow: 2,
    seatCol: 3,
    wellBeingHistory: [82, 80, 81, 79, 81]
  }
];

export const initialSkillNodes: SkillNode[] = [
  // Math Branch
  {
    id: "m_1",
    name: "Cộng trừ số phạm vi 100",
    subject: "math",
    description: "Nắm vững thực hiện cộng trừ không nhớ và có nhớ trong phạm vi 100.",
    points: 15,
    prerequisites: [],
    completedCount: 12,
    unlocked: true
  },
  {
    id: "m_2",
    name: "Bảng cửu chương 2-5",
    subject: "math",
    description: "Nhớ và vận dụng trôi chảy bảng nhân chia cơ bản từ 2 đến 5.",
    points: 25,
    prerequisites: ["m_1"],
    completedCount: 8,
    unlocked: true
  },
  {
    id: "m_3",
    name: "Hình học phẳng sơ đẳng",
    subject: "math",
    description: "Nhận dạng tam giác, tứ giác, chu vi và diện tích cơ chế ghép hình.",
    points: 30,
    prerequisites: ["m_2"],
    completedCount: 3,
    unlocked: false
  },

  // Language Branch
  {
    id: "l_1",
    name: "Ghép câu chủ vị cơ bản",
    subject: "language",
    description: "Nhận dạng thành phần chính của câu tiếng Việt: Chủ ngữ và Vị ngữ.",
    points: 15,
    prerequisites: [],
    completedCount: 12,
    unlocked: true
  },
  {
    id: "l_2",
    name: "Tả cảnh ngắn 150 từ",
    subject: "language",
    description: "Sử dụng từ hoa mỹ và biện pháp so sánh nhân hóa tả cảnh vật.",
    points: 25,
    prerequisites: ["l_1"],
    completedCount: 7,
    unlocked: true
  },
  {
    id: "l_3",
    name: "Phân tích trạng ngữ câu",
    subject: "language",
    description: "Tìm và phân tích trạng ngữ chỉ thời gian, địa điểm, mục đích.",
    points: 30,
    prerequisites: ["l_2"],
    completedCount: 4,
    unlocked: false
  },

  // Science Branch
  {
    id: "s_1",
    name: "Vòng đời của thực vật",
    subject: "science",
    description: "Sự nảy mầm, phát triển, quang hợp và sinh sản của cây hoa màu.",
    points: 20,
    prerequisites: [],
    completedCount: 10,
    unlocked: true
  },
  {
    id: "s_2",
    name: "Trọng lực và Lực ma sát",
    subject: "science",
    description: "Nhận thức các loại lực cơ học trong đời sống thông qua thí nghiệm viên bi rơi.",
    points: 30,
    prerequisites: ["s_1"],
    completedCount: 5,
    unlocked: true
  },

  // Soft Skills
  {
    id: "ss_1",
    name: "Giao tiếp nhóm tích cực",
    subject: "softSkills",
    description: "Lắng nghe tích cực, không ngắt lời, đồng thấu cảm trong hội thoại.",
    points: 20,
    prerequisites: [],
    completedCount: 11,
    unlocked: true
  },
  {
    id: "ss_2",
    name: "Kiểm soát cảm xúc (EQ)",
    subject: "softSkills",
    description: "Kỹ thuật hít thở 4 giây khi giận dữ và gọi tên cảm xúc chính xác.",
    points: 30,
    prerequisites: ["ss_1"],
    completedCount: 6,
    unlocked: true
  }
];

export const initialQuests: Quest[] = [
  {
    id: "q_1",
    title: "Thử Thách Nhân Bảng 5",
    description: "Tất cả học sinh hoàn thiện quiz bảng cửu chương 5 tốc độ cao.",
    subject: "math",
    xpAward: 100,
    completed: false,
    assignedTo: "all"
  },
  {
    id: "q_2",
    title: "Văn Sĩ Nhí Tả Cảnh",
    description: "Học sinh viết một đoạn văn ngắn tả tia nắng bình minh có chứa nhân hóa.",
    subject: "language",
    xpAward: 120,
    completed: true,
    assignedTo: "all"
  },
  {
    id: "q_3",
    title: "Đại Sứ Hòa Bình lớp học",
    description: "Lê Tuấn Kiệt hỗ trợ dọn dẹp bàn học chung cùng nhóm 2 tuần liên tiếp câu thúc.",
    subject: "softSkills",
    xpAward: 150,
    completed: false,
    assignedTo: "std_3"
  }
];

export const initialLessonPlans: LessonPlan[] = [
  {
    id: "lp_1",
    title: "Phương trình cộng nhân quả",
    subject: "math",
    objective: "Biết chuyển đổi phép cộng lặp nhiều lần thành phép nhân đơn giản.",
    gamificationElement: "Tạo trò chơi 'Ghép thẻ kẹo dẻo' để tính số viên kẹo nhận được.",
    resources: ["Thẻ kẹo tương tác", "Bàn tính hạt màu"],
    isCompleted: true
  },
  {
    id: "lp_2",
    title: "Thủ thuật so sánh ngôn từ",
    subject: "language",
    objective: "HS biết dùng từ 'như', 'tựa như' để viết câu thơ so sánh phong phú.",
    gamificationElement: "Hoạt động 'Săn lùng kho báu ẩn dụ' trong khuôn viên trường học.",
    resources: ["Phiếu giải đố", "Bình chọn sao đỏ"],
    isCompleted: false
  },
  {
    id: "lp_3",
    title: "Thí nghiệm ánh sáng khúc xạ",
    subject: "science",
    objective: "Giải thích hiện tượng chiếc bút chì bị bẻ gãy khi bỏ vào cốc nước.",
    gamificationElement: "Nhận huy hiệu 'Phù Thủy Ánh Sáng' cho nhóm giải thích đúng.",
    resources: ["Cốc thủy tinh", "Đèn pin laser đồ chơi", "Sách thực nghiệm"],
    isCompleted: false
  }
];
