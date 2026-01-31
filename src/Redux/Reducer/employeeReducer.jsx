const initialState = {
  tasks: [],
  error: null
};

const employeeReducer = (state = initialState, action) => {
  switch (action.type) {
    case "EMP_TASK_SUCCESS":
      return { ...state, tasks: action.payload, error: null };
    case "EMP_TASK_FAIL":
      return { ...state, tasks: [], error: action.payload };
    case "TASK_UPDATE":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t._id === action.payload._id ? action.payload : t
        ),
      };
    default:
      return state;
  }
}

export default employeeReducer;
