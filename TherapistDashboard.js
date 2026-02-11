import { useEffect, useState } from "react";
import Chat from "./Chat";

function TherapistDashboard() {
  const therapistId = "698a20454e63a8df3fafcbde"; // hardcoded therapist ObjectId
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res = await fetch("http://localhost:5000/chat-users"); // backend route to fetch all users
        const data = await res.json();

        if (data.success) {
          // Filter users who have messaged this therapist
          const filtered = data.users.filter(u => 
            u.chats.some(c => 
              c.senderId === therapistId || c.receiverId === therapistId
            )
          );
          setUsers(filtered);
        }
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };

    loadUsers();
  }, []);

  return (
    <div>
      <h2>Therapist Dashboard</h2>
      <h3>Users who chatted with you:</h3>
      {users.length === 0 && <p>No users yet</p>}
      <ul>
        {users.map(u => (
          <li key={u._id}>
            <button onClick={() => setSelectedUserId(u._id)}>
              {u.anonymousName} ({u.email})
            </button>
          </li>
        ))}
      </ul>

      {/* Show chat with selected user */}
      {selectedUserId && <Chat receiverId={selectedUserId} />}
    </div>
  );
}

export default TherapistDashboard;
