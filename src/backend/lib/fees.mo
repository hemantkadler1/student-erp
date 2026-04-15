import Types "../types/fees";
import List "mo:core/List";

module {
  public func getFees(installments : List.List<Types.FeeInstallment>) : [Types.FeeInstallment] {
    installments.toArray();
  };

  public func getFeesSummary(installments : List.List<Types.FeeInstallment>) : Types.FeesSummary {
    let arr = installments.toArray();
    var total : Float = 0.0;
    var paid : Float = 0.0;
    var pending : Float = 0.0;
    for (inst in arr.values()) {
      total += inst.amount;
      switch (inst.status) {
        case (#Paid) { paid += inst.amount };
        case (#Pending) { pending += inst.amount };
        case (#Overdue) { pending += inst.amount };
      };
    };
    { totalAmount = total; paidAmount = paid; pendingAmount = pending };
  };
};
