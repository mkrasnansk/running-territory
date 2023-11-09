import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    primary: "#178a65",
    secondary: "#bab4a6",
    light: "#fdfaf1",
    contrast: "#eed053",
    active: "#17f1ac",
    inactive: "#b1f5df",
    background: "#178a65",
    strava: "#fc4c02",
};

export const accessSlice = createSlice({
    name: "colors",
    initialState,

});

export default accessSlice.reducer;
