import ResultTypes "../types/results";
import ResultLib "../lib/results";
import List "mo:core/List";

mixin (examResults : List.List<ResultTypes.ExamResult>) {
  public query func getExamResults() : async [ResultTypes.ExamResult] {
    ResultLib.getExamResults(examResults);
  };

  public query func getExamResultById(id : Nat) : async ?ResultTypes.ExamResult {
    ResultLib.getExamResultById(examResults, id);
  };

  public query func getExamSummary() : async ResultTypes.ExamSummary {
    ResultLib.getExamSummary(examResults);
  };
};
