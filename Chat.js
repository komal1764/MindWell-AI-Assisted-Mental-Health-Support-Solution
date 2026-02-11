import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Chat.css"; // optional styling

function Chat() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [userId, setUserId] = useState(null);

  // Get userId from localStorage on mount
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser?.id) {
      setUserId(storedUser.id);
    } else {
      setStatus("User ID missing. Please login again.");
    }
  }, []);

  const sendMessage = async () => {
    if (!userId) {
      setStatus("User ID missing. Please login again.");
      return;
    }

    if (!message.trim()) {
      setStatus("Please type a message.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/chat/send", {
        userId,
        message,
      });

      if (res.data.success) {
        setStatus("Message sent to therapist!");
        setMessage("");
      } else {
        setStatus("Failed to send message.");
      }
    } catch (err) {
      console.error(err);
      setStatus("Error sending message. Check backend URL and server.");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-container">
      <h2>Chat with Therapist</h2>
      <textarea
        rows={4}
        cols={50}
        placeholder="Type your message here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button onClick={sendMessage}>Send</button>
      {status && <p className="status">{status}</p>}
    </div>
  );
}

export default Chat;
