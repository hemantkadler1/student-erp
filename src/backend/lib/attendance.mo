import Types "../types/attendance";
import List "mo:core/List";

module {
  public func getAttendance(records : List.List<Types.AttendanceRecord>) : [Types.AttendanceRecord] {
    records.toArray();
  };

  public func getAttendanceSummary(records : List.List<Types.AttendanceRecord>) : Types.AttendanceSummary {
    let arr = records.toArray();
    let total = arr.size();
    var present = 0;
    var absent = 0;
    var leave = 0;
    for (r in arr.values()) {
      switch (r.status) {
        case (#Present) { present += 1 };
        case (#Absent) { absent += 1 };
        case (#Leave) { leave += 1 };
      };
    };
    let percentage : Float = if (total == 0) 0.0 else (present.toFloat() / total.toFloat()) * 100.0;
    { totalDays = total; present; absent; leave; percentage };
  };
};
