export interface Student {
  id: string;
  name: string;
  academicLevel: number; // 1-5 (5 is excellent, 1 is struggling)
  behaviorLevel: number; // 1-5 (5 is highly focused, 1 is hyperactive/easily distracted)
  happinessScore: number; // 0-100 (Well-being Index)
  attendance: "present" | "absent" | "excused";
  avatarSeed: string; // Emoji or color class for display
  skills: {
    math: number; // 0-100% completion
    language: number; // 0-100% completion
    science: number; // 0-100% completion
    softSkills: number; // 0-100% completion
  };
  grades: {
    midterm: number | null;
    final: number | null;
    homework: number | null;
  };
  seatRow: number;
  seatCol: number;
  wellBeingHistory: number[]; // past 5 days well-being scores for trendline graph
}

export interface SkillNode {
  id: string;
  name: string;
  subject: "math" | "language" | "science" | "softSkills";
  description: string;
  points: number; // Gamification points
  prerequisites: string[]; // ids of other skill nodes
  completedCount: number; // number of students who completed it
  unlocked: boolean;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  subject: "math" | "language" | "science" | "softSkills";
  xpAward: number;
  completed: boolean;
  assignedTo: string; // "all" or specific student id
}

export interface Message {
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

export interface LessonPlan {
  id: string;
  title: string;
  subject: "math" | "language" | "science" | "softSkills";
  objective: string;
  gamificationElement: string;
  resources: string[]; // links or materials
  isCompleted: boolean;
}
