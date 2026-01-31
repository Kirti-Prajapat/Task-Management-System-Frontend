const initialState = {
  tasks: [],
  error: null 
};

const adminReducer = (state = initialState, action) => {
    switch (action.type) {
        case "ADMIN_TASK_SUCCESS":
            return { ...state, tasks: action.payload, error: null}
        case "ADMIN_TASK_FAIL":
            return {...state, tasks: [], error: action.payload }
        
        default:
            return state
    }
}

export default adminReducer;