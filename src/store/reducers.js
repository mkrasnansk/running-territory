import { combineReducers } from "@reduxjs/toolkit";
import accessReducer from "./features/auth/accessSlice";
import activitiesReducer from "./features/activities/activitiesSlice";
import colorsReducers from './features/theme/colorsSlice'
import detailsReducer from "./features/activities/detailsSlice";

const rootReducer = combineReducers({
  access: accessReducer,
  activities: activitiesReducer,
  colors: colorsReducers,
  activitiesDetails: detailsReducer
});
export default rootReducer;
