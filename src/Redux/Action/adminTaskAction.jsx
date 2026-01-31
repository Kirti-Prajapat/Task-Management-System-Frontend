
import axios from "axios";

// Get all task 

const getAllTasks = () => async (dispatch) => {
  try {
    const res = await axios.get("http://localhost:8801/task/api/all", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });

    dispatch({
      type: "ADMIN_TASK_SUCCESS",
      payload: res.data
    });

  } catch (error) {
    dispatch({
      type: "ADMIN_TASK_FAIL",
      payload: error.response?.data?.message || error.message,
    });
  }
};

export default getAllTasks;
