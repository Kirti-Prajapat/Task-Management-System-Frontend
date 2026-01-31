import { combineReducers } from "redux";
import adminReducer from "./Reducer/adminReducer";
import employeeReducer from "./Reducer/employeeReducer";

const root = combineReducers({
   adminTasks: adminReducer,
   employeeTasks: employeeReducer,
})

export default root;