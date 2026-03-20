import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { patients } from "../../data/patients";
import type { Patient } from "../../types";

export type PatientViewMode = "grid" | "list";

interface PatientsState {
  records: Patient[];
  viewMode: PatientViewMode;
}

const initialState: PatientsState = {
  records: patients,
  viewMode: "grid",
};

const patientsSlice = createSlice({
  name: "patients",
  initialState,
  reducers: {
    setViewMode(state, action: PayloadAction<PatientViewMode>) {
      state.viewMode = action.payload;
    },
  },
});

export const { setViewMode } = patientsSlice.actions;
export const patientsReducer = patientsSlice.reducer;
