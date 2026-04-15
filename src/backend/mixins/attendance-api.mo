import AttendanceTypes "../types/attendance";
import AttendanceLib "../lib/attendance";
import List "mo:core/List";

mixin (attendanceRecords : List.List<AttendanceTypes.AttendanceRecord>) {
  public query func getAttendance() : async [AttendanceTypes.AttendanceRecord] {
    AttendanceLib.getAttendance(attendanceRecords);
  };

  public query func getAttendanceSummary() : async AttendanceTypes.AttendanceSummary {
    AttendanceLib.getAttendanceSummary(attendanceRecords);
  };
};
