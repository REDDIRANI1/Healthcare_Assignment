export type PatientStatus = "Critical" | "Stable" | "Discharged";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  condition: string;
  doctor: string;
  room: string;
  status: PatientStatus;
  admittedOn: string;
}
