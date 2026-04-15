import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface StudentProfile {
    id: bigint;
    name: string;
    section: string;
    rollNumber: string;
    contactEmail: string;
    className: string;
    contactPhone: string;
}
export interface FeeInstallment {
    id: bigint;
    status: FeeStatus;
    name: string;
    dueDate: string;
    paidDate?: string;
    amount: number;
}
export interface ExamSummary {
    gpa: number;
    passedExams: bigint;
    totalExams: bigint;
}
export interface FeesSummary {
    totalAmount: number;
    paidAmount: number;
    pendingAmount: number;
}
export interface ExamResult {
    id: bigint;
    totalMarks: bigint;
    subject: string;
    marksObtained: bigint;
    date: string;
    term: string;
    grade: string;
    examName: string;
    passingMarks: bigint;
    remarks: string;
}
export interface AttendanceSummary {
    present: bigint;
    totalDays: bigint;
    leave: bigint;
    absent: bigint;
    percentage: number;
}
export interface AttendanceRecord {
    status: AttendanceStatus;
    subject: string;
    date: string;
    dayOfWeek: string;
}
export interface Assignment {
    id: bigint;
    status: AssignmentStatus;
    title: string;
    subject: string;
    dueDate: string;
    description: string;
    instructions: string;
}
export enum AssignmentStatus {
    Submitted = "Submitted",
    Pending = "Pending"
}
export enum AttendanceStatus {
    Leave = "Leave",
    Present = "Present",
    Absent = "Absent"
}
export enum FeeStatus {
    Paid = "Paid",
    Overdue = "Overdue",
    Pending = "Pending"
}
export interface backendInterface {
    getAssignmentById(id: bigint): Promise<Assignment | null>;
    getAssignments(): Promise<Array<Assignment>>;
    getAttendance(): Promise<Array<AttendanceRecord>>;
    getAttendanceSummary(): Promise<AttendanceSummary>;
    getExamResultById(id: bigint): Promise<ExamResult | null>;
    getExamResults(): Promise<Array<ExamResult>>;
    getExamSummary(): Promise<ExamSummary>;
    getFees(): Promise<Array<FeeInstallment>>;
    getFeesSummary(): Promise<FeesSummary>;
    getStudentProfile(): Promise<StudentProfile>;
}
