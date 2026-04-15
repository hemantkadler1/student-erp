import Types "../types/assignments";
import List "mo:core/List";

module {
  public func getAssignments(assignments : List.List<Types.Assignment>) : [Types.Assignment] {
    assignments.toArray();
  };

  public func getAssignmentById(assignments : List.List<Types.Assignment>, id : Nat) : ?Types.Assignment {
    assignments.find(func(a) { a.id == id });
  };
};
