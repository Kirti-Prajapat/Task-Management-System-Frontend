import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import  getAllTasks  from "../Redux/Action/adminTaskAction"; 

function AdminDashboard() {
  const token = localStorage.getItem("token");
  const dispatch = useDispatch();

  // Redux tasks
  const { tasks, error } = useSelector((state) => state.adminTasks);

  const [employeeForm, setEmployeeForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    department: "",
  });

  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    id: null,
    title: "",
    description: "",
    assignedTo: "",
    priority: "Low",
    deadline: "",
    status: "Pending",
  });
  const [isEditing, setIsEditing] = useState(false);

  // ---------------- Create Employee ----------------
  const createEmployee = async () => {
    if (!employeeForm.name || !employeeForm.email || !employeeForm.password) {
      alert("Please fill required fields");
      return;
    }

    try {
      const payload = { ...employeeForm, role: "employee" };

      const res = await axios.post( "https://task-management-system-backend-pvw3.onrender.com/user/api/create-employee",
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(res.data.message);

      setEmployees((prev) => [...prev, res.data.employee]);

      setEmployeeForm({
        name: "",
        email: "",
        password: "",
        phone: "",
        department: "",
      });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error creating employee");
    }
  };

  // ---------------- Fetch Employees & Tasks ----------------
  useEffect(() => {
    dispatch(getAllTasks()); // Fetch tasks via Redux

    // Fetch employees
    axios
      .get("https://task-management-system-backend-pvw3.onrender.com/user/api/getAllUser", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) =>
        setEmployees(res.data.filter((u) => u.role === "employee"))
      )
      .catch((err) => console.log(err));
  }, [dispatch, token]);

  // ---------------- Task Statistics ----------------
  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((t) => t.status === "Pending").length;
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const inProgressTasks = tasks.filter((t) => t.status === "In Progress").length;

  // ---------------- Create / Update Task ----------------
  const handleSubmit = async () => {
    if (!form.title || !form.assignedTo || !form.deadline) {
      alert("Please fill all required fields!");
      return;
    }

    const payload = {
      title: form.title,
      description: form.description,
      employeeId: form.assignedTo,
      priority: form.priority,
      deadline: form.deadline,
      status: form.status,
    };

    try {
      const res = isEditing
        ? await axios.put(
            `https://task-management-system-backend-pvw3.onrender.com/task/api/update/${form.id}`,
            payload,
            { headers: { Authorization: `Bearer ${token}` } }
          )
        : await axios.post("https://task-management-system-backend-pvw3.onrender.com/task/api/create", payload, {
            headers: { Authorization: `Bearer ${token}` },
          });

      const updatedTask = res.data.task || res.data;

      // Update Redux state manually

      const updatedTasks = isEditing
        ? tasks.map((t) => (t._id === updatedTask._id ? updatedTask : t))
        : [updatedTask, ...tasks];

      dispatch({ type: "TASK_SUCCESS", payload: updatedTasks });

      setForm({
        id: null,
        title: "",
        description: "",
        assignedTo: "",
        priority: "Low",
        deadline: "",
        status: "Pending",
      });
      setIsEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  // ---------------- Delete Task ----------------
  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://task-management-system-backend-pvw3.onrender.com/task/api/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const updatedTasks = tasks.filter((t) => t._id !== id);
      dispatch({ type: "TASK_SUCCESS", payload: updatedTasks });
    } catch (err) {
      console.log(err);
    }
  };

  // ---------------- Edit Task ----------------

  const handleEdit = (task) => {
    setForm({
      id: task._id,
      title: task.title,
      description: task.description,
      assignedTo: task.assignedTo?._id || task.assignedTo,
      priority: task.priority,
      deadline: task.deadline.split("T")[0],
      status: task.status,
    });
    setIsEditing(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-6">
      {/* Header */}
      <header className="flex justify-between flex-col items-center mb-6 lg:flex-row md:flex-row">
        <h1 className="text-3xl font-bold text-indigo-700">Admin Dashboard</h1>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.reload();
          }}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </header>

      {/* Employee Form */}

      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Create Employee</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            placeholder="Name"
            value={employeeForm.name}
            onChange={(e) =>
              setEmployeeForm({ ...employeeForm, name: e.target.value })
            }
            className="border p-2 rounded"
          />
          <input
            placeholder="Email"
            value={employeeForm.email}
            onChange={(e) =>
              setEmployeeForm({ ...employeeForm, email: e.target.value })
            }
            className="border p-2 rounded"
          />
          <input
            placeholder="Temporary Password"
            value={employeeForm.password}
            onChange={(e) =>
              setEmployeeForm({ ...employeeForm, password: e.target.value })
            }
            className="border p-2 rounded"
          />
          <input
            placeholder="Phone"
            value={employeeForm.phone}
            onChange={(e) =>
              setEmployeeForm({ ...employeeForm, phone: e.target.value })
            }
            className="border p-2 rounded"
          />
          <input
            placeholder="Department"
            value={employeeForm.department}
            onChange={(e) =>
              setEmployeeForm({ ...employeeForm, department: e.target.value })
            }
            className="border p-2 rounded"
          />
        </div>
        <button
          onClick={createEmployee}
          className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Create Employee
        </button>
      </div>

      {/* Task Stats */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white shadow rounded p-4 text-center">
          <h3 className="text-gray-500">Total Tasks</h3>
          <p className="text-2xl font-bold">{totalTasks}</p>
        </div>
        <div className="bg-yellow-100 shadow rounded p-4 text-center">
          <h3 className="text-gray-500">Pending</h3>
          <p className="text-2xl font-bold">{pendingTasks}</p>
        </div>
        <div className="bg-blue-100 shadow rounded p-4 text-center">
          <h3 className="text-gray-500">In Progress</h3>
          <p className="text-2xl font-bold">{inProgressTasks}</p>
        </div>
        <div className="bg-green-100 shadow rounded p-4 text-center">
          <h3 className="text-gray-500">Completed</h3>
          <p className="text-2xl font-bold">{completedTasks}</p>
        </div>
      </div>

      {/* Task Form */}

      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">
          {isEditing ? "Update Task" : "Create Task"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="border p-2 rounded"
          />
          <select
            value={form.assignedTo}
            onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
            className="border p-2 rounded"
          >
            <option value="">Select Employee</option>
            {employees.map((emp) => (
              <option key={emp._id} value={emp._id}>
                {emp.name}
              </option>
            ))}
          </select>
          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
            className="border p-2 rounded"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <input
            type="date"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            className="border p-2 rounded"
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="border p-2 rounded"
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>
        <button
          onClick={handleSubmit}
          className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          {isEditing ? "Update Task" : "Create Task"}
        </button>
      </div>

      {/* Task Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">All Tasks</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-indigo-50 text-indigo-700">
              <tr>
                <th className="p-2 border">Title</th>
                <th className="p-2 border">Employee</th>
                <th className="p-2 border">Priority</th>
                <th className="p-2 border">Deadline</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length > 0 ? (
                tasks.map((task) => (
                  <tr
                    key={task._id}
                    className="border-t text-center hover:bg-gray-50"
                  >
                    <td className="p-2">{task.title}</td>
                    <td className="p-2">{task.assignedTo?.name || "N/A"}</td>
                    <td className="p-2">{task.priority}</td>
                    <td className="p-2">
                      {new Date(task.deadline).toLocaleDateString("en-GB")}
                    </td>
                    <td className="p-2">{task.status}</td>
                    <td className="p-2 flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(task)}
                        className="bg-indigo-500 text-white px-2 py-1 rounded hover:bg-indigo-600 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(task._id)}
                        className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center p-4 text-gray-500">
                    No tasks found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
