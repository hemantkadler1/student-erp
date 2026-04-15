module {
  public type ExamResult = {
    id : Nat;
    examName : Text;
    term : Text;
    date : Text;
    subject : Text;
    marksObtained : Nat;
    totalMarks : Nat;
    passingMarks : Nat;
    grade : Text;
    remarks : Text;
  };

  public type ExamSummary = {
    gpa : Float;
    totalExams : Nat;
    passedExams : Nat;
  };
};
