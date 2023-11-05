import { combineReducers } from "@reduxjs/toolkit";
import accessReducer from "./features/auth/accessSlice";
import activitiesReducer from "./features/activities/activitiesSlice";

const rootReducer = combineReducers({
  access: accessReducer,
  activities: activitiesReducer,
});
export default rootReducer;
