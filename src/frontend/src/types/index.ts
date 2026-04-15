// Frontend TypeScript interfaces mirroring backend Motoko types

export interface StudentProfile {
  id: number;
  name: string;
  rollNumber: string;
  className: string;
  section: string;
  contactEmail: string;
  contactPhone: string;
}

export type AttendanceStatus = "Present" | "Absent" | "Leave";

export interface AttendanceRecord {
  date: string;
  dayOfWeek: string;
  status: AttendanceStatus;
  subject: string;
}

export interface AttendanceSummary {
  totalDays: number;
  present: number;
  absent: number;
  leave: number;
  percentage: number;
}

export type FeeStatus = "Paid" | "Pending" | "Overdue";

export interface FeeInstallment {
  id: number;
  name: string;
  amount: number;
  dueDate: string;
  paidDate: string | null;
  status: FeeStatus;
}

export interface FeesSummary {
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
}

export type AssignmentStatus = "Submitted" | "Pending";

export interface Assignment {
  id: number;
  subject: string;
  title: string;
  description: string;
  dueDate: string;
  instructions: string;
  status: AssignmentStatus;
}

export interface ExamResult {
  id: number;
  examName: string;
  term: string;
  date: string;
  subject: string;
  marksObtained: number;
  totalMarks: number;
  passingMarks: number;
  grade: string;
  remarks: string;
}

export interface ExamSummary {
  gpa: number;
  totalExams: number;
  passedExams: number;
}

// Static sample data for demo experience
export const SAMPLE_PROFILE: StudentProfile = {
  id: 1,
  name: "Alex Thompson",
  rollNumber: "ST-2024-0042",
  className: "Grade 11",
  section: "A",
  contactEmail: "alex.thompson@student.edu",
  contactPhone: "+1 (555) 234-5678",
};

export const SAMPLE_ATTENDANCE_SUMMARY: AttendanceSummary = {
  totalDays: 120,
  present: 105,
  absent: 10,
  leave: 5,
  percentage: 87.5,
};

export const SAMPLE_ATTENDANCE: AttendanceRecord[] = [
  {
    date: "2026-04-14",
    dayOfWeek: "Monday",
    status: "Present",
    subject: "Mathematics",
  },
  {
    date: "2026-04-14",
    dayOfWeek: "Monday",
    status: "Present",
    subject: "Physics",
  },
  { date: "2026-04-13", dayOfWeek: "Sunday", status: "Leave", subject: "—" },
  {
    date: "2026-04-11",
    dayOfWeek: "Friday",
    status: "Present",
    subject: "Chemistry",
  },
  {
    date: "2026-04-10",
    dayOfWeek: "Thursday",
    status: "Absent",
    subject: "English",
  },
  {
    date: "2026-04-09",
    dayOfWeek: "Wednesday",
    status: "Present",
    subject: "History",
  },
  {
    date: "2026-04-08",
    dayOfWeek: "Tuesday",
    status: "Present",
    subject: "Mathematics",
  },
  {
    date: "2026-04-07",
    dayOfWeek: "Monday",
    status: "Absent",
    subject: "Biology",
  },
  {
    date: "2026-04-04",
    dayOfWeek: "Friday",
    status: "Present",
    subject: "Computer Science",
  },
  {
    date: "2026-04-03",
    dayOfWeek: "Thursday",
    status: "Present",
    subject: "Physics",
  },
];

export const SAMPLE_FEES_SUMMARY: FeesSummary = {
  totalAmount: 48000,
  paidAmount: 32000,
  pendingAmount: 16000,
};

export const SAMPLE_FEES: FeeInstallment[] = [
  {
    id: 1,
    name: "First Term Fee",
    amount: 12000,
    dueDate: "2026-01-15",
    paidDate: "2026-01-10",
    status: "Paid",
  },
  {
    id: 2,
    name: "Second Term Fee",
    amount: 12000,
    dueDate: "2026-03-15",
    paidDate: "2026-03-12",
    status: "Paid",
  },
  {
    id: 3,
    name: "Lab & Library Fee",
    amount: 8000,
    dueDate: "2026-04-01",
    paidDate: "2026-03-30",
    status: "Paid",
  },
  {
    id: 4,
    name: "Third Term Fee",
    amount: 12000,
    dueDate: "2026-05-15",
    paidDate: null,
    status: "Pending",
  },
  {
    id: 5,
    name: "Annual Sports Fee",
    amount: 4000,
    dueDate: "2026-04-10",
    paidDate: null,
    status: "Overdue",
  },
];

export const SAMPLE_ASSIGNMENTS: Assignment[] = [
  {
    id: 1,
    subject: "Mathematics",
    title: "Calculus Problem Set — Chapter 7",
    description: "Solve integration problems from Chapter 7, exercises 1–20.",
    dueDate: "2026-04-18",
    instructions:
      "Show all working steps. Use proper notation. Submit handwritten or PDF.",
    status: "Pending",
  },
  {
    id: 2,
    subject: "Physics",
    title: "Lab Report: Optics Experiment",
    description:
      "Write a full lab report on the refraction experiment conducted on April 9.",
    dueDate: "2026-04-20",
    instructions:
      "Include aim, materials, procedure, observations, and conclusion. Minimum 600 words.",
    status: "Pending",
  },
  {
    id: 3,
    subject: "English",
    title: "Essay: The Digital Age",
    description:
      "Write a 500-word argumentative essay on the impact of technology on education.",
    dueDate: "2026-04-12",
    instructions:
      "Use at least three credible sources. APA citation format required.",
    status: "Submitted",
  },
  {
    id: 4,
    subject: "Chemistry",
    title: "Periodic Table Quiz Prep Notes",
    description:
      "Prepare revision notes for the upcoming quiz on transition metals.",
    dueDate: "2026-04-16",
    instructions:
      "Cover atomic numbers, electronic configurations, and common oxidation states.",
    status: "Submitted",
  },
  {
    id: 5,
    subject: "History",
    title: "Research Report: Industrial Revolution",
    description:
      "500-word report on the causes and effects of the Industrial Revolution.",
    dueDate: "2026-04-22",
    instructions:
      "Use textbook chapters 12–14 as primary reference. Add a bibliography.",
    status: "Pending",
  },
];

export const SAMPLE_EXAM_SUMMARY: ExamSummary = {
  gpa: 3.7,
  totalExams: 12,
  passedExams: 12,
};

export const SAMPLE_EXAM_RESULTS: ExamResult[] = [
  {
    id: 1,
    examName: "Mid-Term Exam",
    term: "Term 2",
    date: "2026-03-10",
    subject: "Mathematics",
    marksObtained: 88,
    totalMarks: 100,
    passingMarks: 40,
    grade: "A",
    remarks: "Excellent performance.",
  },
  {
    id: 2,
    examName: "Mid-Term Exam",
    term: "Term 2",
    date: "2026-03-11",
    subject: "Physics",
    marksObtained: 79,
    totalMarks: 100,
    passingMarks: 40,
    grade: "B+",
    remarks: "Good understanding of concepts.",
  },
  {
    id: 3,
    examName: "Mid-Term Exam",
    term: "Term 2",
    date: "2026-03-12",
    subject: "Chemistry",
    marksObtained: 92,
    totalMarks: 100,
    passingMarks: 40,
    grade: "A+",
    remarks: "Outstanding. Keep it up!",
  },
  {
    id: 4,
    examName: "Mid-Term Exam",
    term: "Term 2",
    date: "2026-03-13",
    subject: "English",
    marksObtained: 85,
    totalMarks: 100,
    passingMarks: 40,
    grade: "A",
    remarks: "Strong vocabulary and grammar.",
  },
  {
    id: 5,
    examName: "Mid-Term Exam",
    term: "Term 2",
    date: "2026-03-14",
    subject: "History",
    marksObtained: 76,
    totalMarks: 100,
    passingMarks: 40,
    grade: "B",
    remarks: "Good grasp of key events.",
  },
  {
    id: 6,
    examName: "Mid-Term Exam",
    term: "Term 2",
    date: "2026-03-15",
    subject: "Computer Science",
    marksObtained: 95,
    totalMarks: 100,
    passingMarks: 40,
    grade: "A+",
    remarks: "Exceptional problem solving.",
  },
  {
    id: 7,
    examName: "Term 1 Finals",
    term: "Term 1",
    date: "2025-11-15",
    subject: "Mathematics",
    marksObtained: 82,
    totalMarks: 100,
    passingMarks: 40,
    grade: "A",
    remarks: "Consistent improvement noted.",
  },
  {
    id: 8,
    examName: "Term 1 Finals",
    term: "Term 1",
    date: "2025-11-16",
    subject: "Physics",
    marksObtained: 74,
    totalMarks: 100,
    passingMarks: 40,
    grade: "B",
    remarks: "Good effort shown.",
  },
  {
    id: 9,
    examName: "Term 1 Finals",
    term: "Term 1",
    date: "2025-11-17",
    subject: "Chemistry",
    marksObtained: 89,
    totalMarks: 100,
    passingMarks: 40,
    grade: "A",
    remarks: "Very good results.",
  },
  {
    id: 10,
    examName: "Term 1 Finals",
    term: "Term 1",
    date: "2025-11-18",
    subject: "English",
    marksObtained: 81,
    totalMarks: 100,
    passingMarks: 40,
    grade: "A",
    remarks: "Well-structured answers.",
  },
  {
    id: 11,
    examName: "Term 1 Finals",
    term: "Term 1",
    date: "2025-11-19",
    subject: "History",
    marksObtained: 70,
    totalMarks: 100,
    passingMarks: 40,
    grade: "B",
    remarks: "More depth needed in analysis.",
  },
  {
    id: 12,
    examName: "Term 1 Finals",
    term: "Term 1",
    date: "2025-11-20",
    subject: "Computer Science",
    marksObtained: 91,
    totalMarks: 100,
    passingMarks: 40,
    grade: "A+",
    remarks: "Top of the class.",
  },
];
