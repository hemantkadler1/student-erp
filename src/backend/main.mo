import AttendanceTypes "types/attendance";
import FeesTypes "types/fees";
import AssignmentTypes "types/assignments";
import ResultTypes "types/results";
import List "mo:core/List";

import ProfileApi "mixins/profile-api";
import AttendanceApi "mixins/attendance-api";
import FeesApi "mixins/fees-api";
import AssignmentsApi "mixins/assignments-api";
import ResultsApi "mixins/results-api";

actor {
  // ── Attendance Records: March–April 2026 ─────────────────────────────────
  let attendanceRecords = List.fromArray<AttendanceTypes.AttendanceRecord>([
    { date = "2026-03-02"; dayOfWeek = "Monday";    status = #Present; subject = "Math" },
    { date = "2026-03-02"; dayOfWeek = "Monday";    status = #Present; subject = "Science" },
    { date = "2026-03-03"; dayOfWeek = "Tuesday";   status = #Present; subject = "English" },
    { date = "2026-03-03"; dayOfWeek = "Tuesday";   status = #Absent;  subject = "History" },
    { date = "2026-03-04"; dayOfWeek = "Wednesday"; status = #Present; subject = "Math" },
    { date = "2026-03-04"; dayOfWeek = "Wednesday"; status = #Present; subject = "PE" },
    { date = "2026-03-05"; dayOfWeek = "Thursday";  status = #Present; subject = "Science" },
    { date = "2026-03-05"; dayOfWeek = "Thursday";  status = #Leave;   subject = "English" },
    { date = "2026-03-06"; dayOfWeek = "Friday";    status = #Present; subject = "History" },
    { date = "2026-03-09"; dayOfWeek = "Monday";    status = #Present; subject = "Math" },
    { date = "2026-03-09"; dayOfWeek = "Monday";    status = #Absent;  subject = "Science" },
    { date = "2026-03-10"; dayOfWeek = "Tuesday";   status = #Present; subject = "English" },
    { date = "2026-03-10"; dayOfWeek = "Tuesday";   status = #Present; subject = "PE" },
    { date = "2026-03-11"; dayOfWeek = "Wednesday"; status = #Present; subject = "Math" },
    { date = "2026-03-12"; dayOfWeek = "Thursday";  status = #Present; subject = "Science" },
    { date = "2026-03-12"; dayOfWeek = "Thursday";  status = #Present; subject = "History" },
    { date = "2026-03-13"; dayOfWeek = "Friday";    status = #Leave;   subject = "English" },
    { date = "2026-03-16"; dayOfWeek = "Monday";    status = #Present; subject = "Math" },
    { date = "2026-03-17"; dayOfWeek = "Tuesday";   status = #Present; subject = "Science" },
    { date = "2026-03-18"; dayOfWeek = "Wednesday"; status = #Absent;  subject = "PE" },
    { date = "2026-03-19"; dayOfWeek = "Thursday";  status = #Present; subject = "English" },
    { date = "2026-03-20"; dayOfWeek = "Friday";    status = #Present; subject = "History" },
    { date = "2026-03-23"; dayOfWeek = "Monday";    status = #Present; subject = "Math" },
    { date = "2026-03-24"; dayOfWeek = "Tuesday";   status = #Present; subject = "Science" },
    { date = "2026-03-25"; dayOfWeek = "Wednesday"; status = #Present; subject = "English" },
    { date = "2026-03-26"; dayOfWeek = "Thursday";  status = #Present; subject = "PE" },
    { date = "2026-03-27"; dayOfWeek = "Friday";    status = #Absent;  subject = "History" },
    { date = "2026-03-30"; dayOfWeek = "Monday";    status = #Present; subject = "Math" },
    { date = "2026-03-31"; dayOfWeek = "Tuesday";   status = #Present; subject = "Science" },
    { date = "2026-04-01"; dayOfWeek = "Wednesday"; status = #Present; subject = "English" },
    { date = "2026-04-02"; dayOfWeek = "Thursday";  status = #Leave;   subject = "Math" },
    { date = "2026-04-03"; dayOfWeek = "Friday";    status = #Present; subject = "PE" },
    { date = "2026-04-06"; dayOfWeek = "Monday";    status = #Present; subject = "Science" },
    { date = "2026-04-07"; dayOfWeek = "Tuesday";   status = #Present; subject = "History" },
    { date = "2026-04-08"; dayOfWeek = "Wednesday"; status = #Present; subject = "Math" },
  ]);

  // ── Fee Installments ──────────────────────────────────────────────────────
  let feeInstallments = List.fromArray<FeesTypes.FeeInstallment>([
    {
      id = 1;
      name = "Q1 Tuition Fee";
      amount = 15000.0;
      dueDate = "2025-04-15";
      paidDate = ?"2025-04-05";
      status = #Paid;
    },
    {
      id = 2;
      name = "Q2 Tuition Fee";
      amount = 15000.0;
      dueDate = "2025-07-15";
      paidDate = ?"2025-07-08";
      status = #Paid;
    },
    {
      id = 3;
      name = "Q3 Tuition Fee";
      amount = 15000.0;
      dueDate = "2025-10-15";
      paidDate = null;
      status = #Pending;
    },
    {
      id = 4;
      name = "Q4 Tuition Fee";
      amount = 15000.0;
      dueDate = "2026-01-15";
      paidDate = null;
      status = #Overdue;
    },
  ]);

  // ── Assignments ───────────────────────────────────────────────────────────
  let assignments = List.fromArray<AssignmentTypes.Assignment>([
    {
      id = 1;
      subject = "Math";
      title = "Quadratic Equations Practice Set";
      description = "Solve all problems from Chapter 4 exercise set.";
      dueDate = "2026-03-10";
      instructions = "Show all working steps. Use the quadratic formula where needed.";
      status = #Submitted;
    },
    {
      id = 2;
      subject = "Science";
      title = "Photosynthesis Lab Report";
      description = "Write a detailed lab report on the photosynthesis experiment conducted in class.";
      dueDate = "2026-03-14";
      instructions = "Include hypothesis, materials, method, observations, and conclusion.";
      status = #Submitted;
    },
    {
      id = 3;
      subject = "English";
      title = "Essay: To Kill a Mockingbird";
      description = "Write a 500-word analytical essay on themes of justice and morality.";
      dueDate = "2026-03-18";
      instructions = "Cite at least three passages from the novel. Use proper essay structure.";
      status = #Submitted;
    },
    {
      id = 4;
      subject = "History";
      title = "World War II Timeline";
      description = "Create a detailed timeline of major events from 1939 to 1945.";
      dueDate = "2026-04-05";
      instructions = "Include at least 20 events. Add brief descriptions for each event.";
      status = #Pending;
    },
    {
      id = 5;
      subject = "Computer Science";
      title = "Introduction to Algorithms";
      description = "Implement and explain bubble sort and selection sort in pseudocode.";
      dueDate = "2026-04-08";
      instructions = "Draw flowcharts for each algorithm. Compare their time complexities.";
      status = #Pending;
    },
    {
      id = 6;
      subject = "Math";
      title = "Trigonometry Problem Set";
      description = "Complete Chapter 7 exercises on sine, cosine, and tangent.";
      dueDate = "2026-04-12";
      instructions = "All answers must include the unit. Round to two decimal places.";
      status = #Pending;
    },
    {
      id = 7;
      subject = "Science";
      title = "Periodic Table Research Project";
      description = "Choose an element and write a research report covering its discovery, properties, and uses.";
      dueDate = "2026-04-15";
      instructions = "Minimum 600 words. Include at least two credible sources.";
      status = #Pending;
    },
    {
      id = 8;
      subject = "English";
      title = "Poetry Analysis: Robert Frost";
      description = "Analyse 'The Road Not Taken' focusing on symbolism and tone.";
      dueDate = "2026-04-18";
      instructions = "Use literary devices terminology. Minimum 400 words.";
      status = #Pending;
    },
  ]);

  // ── Exam Results ──────────────────────────────────────────────────────────
  let examResults = List.fromArray<ResultTypes.ExamResult>([
    {
      id = 1;
      examName = "Mid-Term Examination";
      term = "Term 1";
      date = "2025-09-15";
      subject = "Math";
      marksObtained = 78;
      totalMarks = 100;
      passingMarks = 40;
      grade = "B+";
      remarks = "Good performance. Focus on geometry section.";
    },
    {
      id = 2;
      examName = "Mid-Term Examination";
      term = "Term 1";
      date = "2025-09-16";
      subject = "Science";
      marksObtained = 85;
      totalMarks = 100;
      passingMarks = 40;
      grade = "A";
      remarks = "Excellent work in biology. Physics needs improvement.";
    },
    {
      id = 3;
      examName = "Mid-Term Examination";
      term = "Term 1";
      date = "2025-09-17";
      subject = "English";
      marksObtained = 72;
      totalMarks = 100;
      passingMarks = 40;
      grade = "B";
      remarks = "Good comprehension skills. Work on essay structure.";
    },
    {
      id = 4;
      examName = "Final Examination";
      term = "Term 1";
      date = "2025-11-20";
      subject = "Math";
      marksObtained = 82;
      totalMarks = 100;
      passingMarks = 40;
      grade = "A-";
      remarks = "Significant improvement. Strong in algebra and calculus basics.";
    },
    {
      id = 5;
      examName = "Final Examination";
      term = "Term 1";
      date = "2025-11-21";
      subject = "Science";
      marksObtained = 88;
      totalMarks = 100;
      passingMarks = 40;
      grade = "A";
      remarks = "Outstanding performance. Keep up the great work.";
    },
    {
      id = 6;
      examName = "Final Examination";
      term = "Term 1";
      date = "2025-11-22";
      subject = "English";
      marksObtained = 76;
      totalMarks = 100;
      passingMarks = 40;
      grade = "B+";
      remarks = "Improved essay writing. Reading comprehension is strong.";
    },
  ]);

  include ProfileApi();
  include AttendanceApi(attendanceRecords);
  include FeesApi(feeInstallments);
  include AssignmentsApi(assignments);
  include ResultsApi(examResults);
};
