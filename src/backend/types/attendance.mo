module {
  public type AttendanceStatus = { #Present; #Absent; #Leave };

  public type AttendanceRecord = {
    date : Text;
    dayOfWeek : Text;
    status : AttendanceStatus;
    subject : Text;
  };

  public type AttendanceSummary = {
    totalDays : Nat;
    present : Nat;
    absent : Nat;
    leave : Nat;
    percentage : Float;
  };
};
