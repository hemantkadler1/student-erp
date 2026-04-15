import Types "../types/profile";

module {
  public func getStudentProfile() : Types.StudentProfile {
    {
      id = 1;
      name = "Aryan Sharma";
      rollNumber = "21";
      className = "10";
      section = "A";
      contactEmail = "aryan.sharma@student.edu";
      contactPhone = "+91-98765-43210";
    };
  };
};
