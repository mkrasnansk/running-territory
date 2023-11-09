import { combineReducers } from "@reduxjs/toolkit";
import accessReducer from "./features/auth/accessSlice";
import activitiesReducer from "./features/activities/activitiesSlice";
import colorsReducers from './features/theme/colorsSlice'

const rootReducer = combineReducers({
  access: accessReducer,
  activities: activitiesReducer,
  colors: colorsReducers
});
export default rootReducer;
