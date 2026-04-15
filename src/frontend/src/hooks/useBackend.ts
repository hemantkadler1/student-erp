// Static data backend hook — returns sample data immediately, no loading spinners
import {
  SAMPLE_ASSIGNMENTS,
  SAMPLE_ATTENDANCE,
  SAMPLE_ATTENDANCE_SUMMARY,
  SAMPLE_EXAM_RESULTS,
  SAMPLE_EXAM_SUMMARY,
  SAMPLE_FEES,
  SAMPLE_FEES_SUMMARY,
  SAMPLE_PROFILE,
} from "../types";
import type {
  Assignment,
  AttendanceRecord,
  AttendanceSummary,
  ExamResult,
  ExamSummary,
  FeeInstallment,
  FeesSummary,
  StudentProfile,
} from "../types";

export function useStudentProfile(): StudentProfile {
  return SAMPLE_PROFILE;
}

export function useAttendance(): AttendanceRecord[] {
  return SAMPLE_ATTENDANCE;
}

export function useAttendanceSummary(): AttendanceSummary {
  return SAMPLE_ATTENDANCE_SUMMARY;
}

export function useFees(): FeeInstallment[] {
  return SAMPLE_FEES;
}

export function useFeesSummary(): FeesSummary {
  return SAMPLE_FEES_SUMMARY;
}

export function useAssignments(): Assignment[] {
  return SAMPLE_ASSIGNMENTS;
}

export function useAssignmentById(id: number): Assignment | undefined {
  return SAMPLE_ASSIGNMENTS.find((a) => a.id === id);
}

export function useExamResults(): ExamResult[] {
  return SAMPLE_EXAM_RESULTS;
}

export function useExamResultById(id: number): ExamResult | undefined {
  return SAMPLE_EXAM_RESULTS.find((r) => r.id === id);
}

export function useExamSummary(): ExamSummary {
  return SAMPLE_EXAM_SUMMARY;
}
