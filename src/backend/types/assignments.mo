module {
  public type AssignmentStatus = { #Submitted; #Pending };

  public type Assignment = {
    id : Nat;
    subject : Text;
    title : Text;
    description : Text;
    dueDate : Text;
    instructions : Text;
    status : AssignmentStatus;
  };
};
