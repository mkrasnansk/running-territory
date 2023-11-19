import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: '',
  refresh: '',
  code: ''
};

export const accessSlice = createSlice({
  name: "access",
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
    setRefresh: (state, action) => {
      state.refresh = action.payload;
    },
    setCode: (state, action) => {
      state.code = action.payload;
    },
    removeAccess: (state, action) => {
      state.token = action.payload;
      state.code = action.payload;
      state.refresh = action.payload;
    }
  },
});

export const { setToken, setRefresh, setCode, removeAccess } = accessSlice.actions;

export default accessSlice.reducer;
