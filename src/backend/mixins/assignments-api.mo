import AssignmentTypes "../types/assignments";
import AssignmentLib "../lib/assignments";
import List "mo:core/List";

mixin (assignments : List.List<AssignmentTypes.Assignment>) {
  public query func getAssignments() : async [AssignmentTypes.Assignment] {
    AssignmentLib.getAssignments(assignments);
  };

  public query func getAssignmentById(id : Nat) : async ?AssignmentTypes.Assignment {
    AssignmentLib.getAssignmentById(assignments, id);
  };
};
