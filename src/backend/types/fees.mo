module {
  public type FeeStatus = { #Paid; #Pending; #Overdue };

  public type FeeInstallment = {
    id : Nat;
    name : Text;
    amount : Float;
    dueDate : Text;
    paidDate : ?Text;
    status : FeeStatus;
  };

  public type FeesSummary = {
    totalAmount : Float;
    paidAmount : Float;
    pendingAmount : Float;
  };
};
