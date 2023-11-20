import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    data: [],
};

export const detailsSlice = createSlice({
    name: "activitiesDetails",
    initialState,
    reducers: {
        setDetails: (state, action) => {
            let addNews = state.data.filter(item => !action.payload.id !== item.id);
            console.log(addNews, 'add NEWS', action.payload, state.data);
            state.data = [...state.data, action.payload];
        },
        removeDetails: (state) => {
            state.data = [];
        },
    },
});

export const { setDetails, removeDetails } = detailsSlice.actions;

export default detailsSlice.reducer;
