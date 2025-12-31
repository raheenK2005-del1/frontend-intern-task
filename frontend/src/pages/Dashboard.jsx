import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api";

const Dashboard = () => {
  const navigate = useNavigate();

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  // 🔐 Protect dashboard + load tasks
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      loadTasks();
    }
  }, [navigate]);

  const loadTasks = async () => {
    try {
      const data = await apiRequest("/api/tasks");
      setTasks(data);
    } catch (error) {
      console.error("Failed to load tasks");
      navigate("/login");
    }
  };

  const handleAddTask = async () => {
    if (!task.trim()) return;

    try {
      await apiRequest("/api/tasks", "POST", { title: task });
      setTask("");
      loadTasks();
    } catch (error) {
      alert("Failed to add task");
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await apiRequest(`/api/tasks/${id}`, "DELETE");
      loadTasks();
    } catch (error) {
      alert("Failed to delete task");
    }
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditValue(tasks[index].title);
  };

  const saveEdit = async () => {
    if (!editValue.trim()) return;

    try {
      await apiRequest(`/api/tasks/${tasks[editIndex]._id}`, "PUT", {
        title: editValue,
      });
      setEditIndex(null);
      setEditValue("");
      loadTasks();
    } catch (error) {
      alert("Failed to update task");
    }
  };

  const cancelEdit = () => {
    setEditIndex(null);
    setEditValue("");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Welcome back to Dashboard! 👋
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* Add Task */}
      <div className="bg-gray-800 p-4 rounded mb-6">
        <h2 className="text-xl font-semibold mb-3">Add Task</h2>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 p-2 rounded bg-gray-700 outline-none"
          />
          <button
            onClick={handleAddTask}
            disabled={!task.trim()}
            className={`px-4 py-2 rounded ${
              task.trim()
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-500 cursor-not-allowed"
            }`}
          >
            Add
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="bg-gray-800 p-4 rounded mb-6">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 rounded bg-gray-700 outline-none"
        />
      </div>

      {/* Task List */}
      <div className="bg-gray-800 p-4 rounded">
        <h2 className="text-xl font-semibold mb-3">My Tasks</h2>

        {tasks.length === 0 ? (
          <p className="text-gray-400 italic">
            No tasks yet. Add your first task 🚀
          </p>
        ) : (
          <ul className="space-y-3">
            {tasks
              .filter((t) =>
                t.title.toLowerCase().includes(search.toLowerCase())
              )
              .map((t, index) => (
                <li
                  key={t._id}
                  className="bg-gray-700 p-3 rounded flex justify-between items-center hover:bg-gray-600 transition"
                >
                  {editIndex === index ? (
                    <div className="flex gap-2 w-full">
                      <input
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="flex-1 p-2 rounded bg-gray-600 outline-none"
                      />
                      <button
                        onClick={saveEdit}
                        className="bg-green-600 px-3 rounded"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-gray-500 px-3 rounded"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <span
                        className={
                          t.completed
                            ? "line-through text-gray-400"
                            : ""
                        }
                      >
                        {t.title}
                      </span>

                      <div className="flex gap-3">
                        <button
                          onClick={() => startEdit(index)}
                          className="text-yellow-400 hover:text-yellow-300"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteTask(t._id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </li>
              ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
