import FeesTypes "../types/fees";
import FeesLib "../lib/fees";
import List "mo:core/List";

mixin (feeInstallments : List.List<FeesTypes.FeeInstallment>) {
  public query func getFees() : async [FeesTypes.FeeInstallment] {
    FeesLib.getFees(feeInstallments);
  };

  public query func getFeesSummary() : async FeesTypes.FeesSummary {
    FeesLib.getFeesSummary(feeInstallments);
  };
};
