import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
    } else {
      setUser(storedUser);
    }
  }, [navigate]);

  // Fetch completed tasks for this user
  useEffect(() => {
    if (!user) return;

    const fetchTasks = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/stress/tasks/${user.id}`);
        setTasks(res.data.tasks || []);
      } catch (err) {
        console.error("Error fetching tasks:", err);
      }
    };

    fetchTasks();
  }, [user]);

  /* Calendar logic */
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0-indexed
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const completedDates = tasks
    .map(t => t.date) // backend sends date as YYYY-MM-DD
    .filter(d => d.startsWith(`${year}-${String(month + 1).padStart(2, "0")}`));

  const isCompleted = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return completedDates.includes(dateStr);
  };

  /* Logout function */
  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return null; // wait for user to load

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2>📅 Stress Task Tracker</h2>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <p>Welcome, {user.anonymousName} ({user.email})</p>

      <div className="calendar">
        {[...Array(daysInMonth)].map((_, i) => (
          <div
            key={i}
            className={`day ${isCompleted(i + 1) ? "done" : ""}`}
          >
            {i + 1}
          </div>
        ))}
      </div>

      <button
        className="handle-btn"
        onClick={() => navigate("/handlestress")}
      >
        Handle Stress
      </button>
    </div>
  );
}

export default Profile;
