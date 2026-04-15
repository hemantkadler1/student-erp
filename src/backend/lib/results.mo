import Types "../types/results";
import List "mo:core/List";

module {
  public func getExamResults(results : List.List<Types.ExamResult>) : [Types.ExamResult] {
    results.toArray();
  };

  public func getExamResultById(results : List.List<Types.ExamResult>, id : Nat) : ?Types.ExamResult {
    results.find(func(r) { r.id == id });
  };

  public func getExamSummary(results : List.List<Types.ExamResult>) : Types.ExamSummary {
    let arr = results.toArray();
    let total = arr.size();
    var passed = 0;
    var totalScore : Float = 0.0;
    for (r in arr.values()) {
      if (r.marksObtained >= r.passingMarks) { passed += 1 };
      totalScore += r.marksObtained.toFloat() / r.totalMarks.toFloat() * 4.0;
    };
    let gpa : Float = if (total == 0) 0.0 else totalScore / total.toFloat();
    { gpa; totalExams = total; passedExams = passed };
  };
};
