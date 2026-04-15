import ProfileTypes "../types/profile";
import ProfileLib "../lib/profile";

mixin () {
  public query func getStudentProfile() : async ProfileTypes.StudentProfile {
    ProfileLib.getStudentProfile();
  };
};
