import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
};

export const activitiesSlice = createSlice({
  name: "activities",
  initialState,
  reducers: {
    setActivities: (state, action) => {
      state.data = [...state.data, ...action.payload];
    },
    removeActivities: (state) => {
      state.data = [];
    },
  },
});

export const { setActivities, removeActivities } = activitiesSlice.actions;

export default activitiesSlice.reducer;
