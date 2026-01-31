import axios from "axios";

/*   get employee tasks */

 export const getEmployeeTasks = () => async (dispatch) => {
  try {
    const res = await axios.get(
      "https://task-management-system-backend-pvw3.onrender.com/task/api/my-tasks",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    dispatch({
      type: "EMP_TASK_SUCCESS",
      payload: res.data,
    });
  } catch (error) {
    dispatch({
      type: "EMP_TASK_FAIL",
      payload: error.message,
    });
  }
};

/*  update task status  */
export const updateTaskStatus = (id, status) => async (dispatch) => {
  try {
    const res = await axios.put(
      `https://task-management-system-backend-pvw3.onrender.com/task/api/update/${id}/status`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    dispatch({
      type: "TASK_UPDATE",
      payload: res.data,
    });
  } catch (error) {
    console.log("STATUS UPDATE ERROR:", error);
  }
};
