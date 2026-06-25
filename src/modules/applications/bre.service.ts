import { calculateAge } from "../../common/utils/age-calculator";
import { isValidPan } from "../../common/utils/pan-validator";
import { BreCheckResult, SavePersonalDetailsInput } from "./application.types";

export const runBREChecks = (
  payload: SavePersonalDetailsInput,
): BreCheckResult => {
  const reasons: string[] = [];

  const age = calculateAge(new Date(payload.dateOfBirth));

  if (age < 23 || age > 50) {
    reasons.push("Applicant age must be between 23 and 50");
  }

  if (payload.monthlySalary < 25000) {
    reasons.push("Monthly salary must be at least 25000");
  }

  if (!isValidPan(payload.pan)) {
    reasons.push("Invalid PAN format");
  }

  if (payload.employmentMode === "UNEMPLOYED") {
    reasons.push("Employment mode cannot be unemployed");
  }

  return {
    passed: reasons.length === 0,
    reasons,
  };
};
