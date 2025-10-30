// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import "bootstrap/dist/css/bootstrap.min.css";


// function Dashboard() {
//   const [tasks, setTasks] = useState([]);
//   const [newTask, setNewTask] = useState({ title: "", description: "" });
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const fetchTasks = async () => {
//     const res = await axios.get("http://localhost:5000/api/tasks", {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     setTasks(res.data);
//   };

//   const addTask = async (e) => {
//     e.preventDefault();
//     await axios.post("http://localhost:5000/api/tasks", newTask, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     fetchTasks();
//   };

//   const deleteTask = async (id) => {
//     await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     fetchTasks();
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   useEffect(() => { fetchTasks(); }, []);

//   return (
//     <div>
//       <h2>Dashboard</h2>
//       <button onClick={logout}>Logout</button>

//       <form onSubmit={addTask}>
//         <input placeholder="Title" onChange={e => setNewTask({ ...newTask, title: e.target.value })} />
//         <input placeholder="Description" onChange={e => setNewTask({ ...newTask, description: e.target.value })} />
//         <button type="submit">Add</button>
//       </form>

//       <ul>
//         {tasks.map(t => (
//           <li key={t._id}>
//             {t.title} - {t.status}
//             <button onClick={() => deleteTask(t._id)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default Dashboard;
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "bootstrap/dist/css/bootstrap.min.css";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Fetch tasks from server
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch tasks.");
    }
    setLoading(false);
  };

  // Add a new task
  const addTask = async (e) => {
    e.preventDefault();
    if (!newTask.title || !newTask.description) {
      setError("Please enter both title and description");
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/tasks", newTask, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNewTask({ title: "", description: "" });
      fetchTasks();
    } catch {
      setError("Failed to add task.");
    }
  };

  // Delete a task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
    } catch {
      setError("Failed to delete task.");
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Dashboard</h2>
        <button className="btn btn-danger" onClick={logout}>Logout</button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <form className="mb-4" onSubmit={addTask}>
        <div className="row g-2">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Title"
              value={newTask.title}
              onChange={e => setNewTask({ ...newTask, title: e.target.value })}
            />
          </div>
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Description"
              value={newTask.description}
              onChange={e => setNewTask({ ...newTask, description: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100">Add Task</button>
          </div>
        </div>
      </form>

      {loading ? (
        <div>Loading tasks...</div>
      ) : (
        <ul className="list-group">
          {tasks.map(t => (
            <li key={t._id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <strong>{t.title}</strong> <span className="badge bg-secondary ms-2">{t.status}</span>
                <div className="text-muted">{t.description}</div>
              </div>
              <button className="btn btn-sm btn-outline-danger" onClick={() => deleteTask(t._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;

