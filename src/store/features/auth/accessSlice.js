import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: '',
};

export const accessSlice = createSlice({
  name: "access",
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
  },
});

export const { setToken } = accessSlice.actions;

export default accessSlice.reducer;
