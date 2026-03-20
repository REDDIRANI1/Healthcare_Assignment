import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  uid: string | null;
  email: string | null;
  initializing: boolean;
}

const initialState: AuthState = {
  uid: null,
  email: null,
  initializing: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<{ uid: string; email: string | null }>) {
      state.uid = action.payload.uid;
      state.email = action.payload.email;
      state.initializing = false;
    },
    clearUser(state) {
      state.uid = null;
      state.email = null;
      state.initializing = false;
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;
export const authReducer = authSlice.reducer;
