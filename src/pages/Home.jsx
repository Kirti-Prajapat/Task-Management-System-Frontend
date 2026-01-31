import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Home() {
  const navigate = useNavigate();
  const [role, setRole] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [showSignup, setShowSignup] = useState(false);

  // Decode token & check role, auto redirect

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setRole(decoded.role);

        // Auto redirect to proper dashboard

        if (decoded.role === "admin") navigate("/admin");
        else if (decoded.role === "employee") navigate("/employee");
      } catch (err) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setRole(null);
      }
    }
  }, [token, navigate]);

  // Check if admin exists in DB

  useEffect(() => {
    const checkAdminExists = async () => {
      try {
        const res = await fetch("https://task-management-system-backend-pvw3.onrender.com/user/api/check-admin");
        const data = await res.json();


        // Agar admin does not exist -> show signup

        setShowSignup(!data.adminExists);
      } catch (err) {
        console.log("Error checking admin:", err);
      }
    };
    checkAdminExists();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">
          Task Management System
        </h1>

        <div className="space-x-3">
          {token ? (
            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                setToken(null);
                setRole(null);
                navigate("/signin");
              }}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
            >
              Logout
            </button>
          ) : (
            <>
              <button
                onClick={() => navigate("/signin")}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1 rounded"
              >
                Sign In
              </button>

              {showSignup && (
                <button
                  onClick={() => navigate("/signup")}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded"
                >
                  Sign Up (Admin)
                </button>
              )}
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Manage Tasks Efficiently
        </h2>
        <p className="text-gray-600 max-w-xl mb-8">
          Assign tasks, track progress, and improve productivity with our
          simple and powerful task management system.
        </p>

        {/* Role-based action cards */}
        {token && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
            {role === "admin" && (
              <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-2 text-indigo-600">
                  Admin Panel
                </h3>
                <p className="text-gray-600 mb-4">
                  Create, assign, update, and delete tasks. Monitor employee
                  progress in real time.
                </p>
                <button
                  onClick={() => navigate("/admin")}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded"
                >
                  Go to Admin Dashboard
                </button>
              </div>
            )}

            {role === "employee" && (
              <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-2 text-green-600">
                  Employee Panel
                </h3>
                <p className="text-gray-600 mb-4">
                  View assigned tasks, update task status, and track deadlines
                  easily.
                </p>
                <button
                  onClick={() => navigate("/employee")}
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
                >
                  View My Tasks
                </button>
              </div>
            )}
          </div>
        )}
      </section>

    </div>
  );
}

export default Home;
