import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {getEmployeeTasks,  updateTaskStatus} from "../Redux/Action/employeeTaskAction";


function EmployeeDashboard() {
  const dispatch = useDispatch();
  const { tasks, error } = useSelector((state) => state.employeeTasks);


  useEffect(() => {
    dispatch(getEmployeeTasks());
  }, [dispatch]);



  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-indigo-700">
          👨‍💼 My Assigned Tasks
        </h1>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.reload();
          }}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow"
        >
          Logout
        </button>
      </div>

      {/* Empty State */}
      {tasks.length === 0 ? (
        <div className="text-center text-gray-500 mt-32">
          <p className="text-xl">No tasks assigned yet...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
            >
              {/* Title */}
              <h2 className="text-xl font-semibold text-indigo-700 mb-2">
                {task.title}
              </h2>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">
                {task.description}
              </p>

              {/* Deadline */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500">
                  📅 {new Date(task.deadline).toLocaleDateString()}
                </span>

                {/* Status Badge */}
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full
                    ${task.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : task.status === "In Progress"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                >
                  {task.status}
                </span>
              </div>

              {/* Status Change */}
              <select
                value={task.status}
                onChange={(e) => dispatch(updateTaskStatus(task._id, e.target.value))}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmployeeDashboard;
