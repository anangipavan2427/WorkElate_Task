// src/App.js
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const dummyChats = [
  { id: 1, name: "Alice", lastMessage: "Let’s meet tomorrow", time: "10:30 AM" },
  { id: 2, name: "Bob", lastMessage: "Got it, thanks!", time: "9:15 AM" },
  { id: 3, name: "Charlie", lastMessage: "See you soon!", time: "Yesterday" },
];

const initialMessages = [
  { id: 1, sender: "Alice", text: "Hey, how are you?" },
  { id: 2, sender: "You", text: "I’m good, what about you?" },
  { id: 3, sender: "Alice", text: "Doing well, thanks!" },
];

function App() {
  const [screen, setScreen] = useState("chatList");
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState(initialMessages);
  const [newChatName, setNewChatName] = useState("");
  const [icebreaker, setIcebreaker] = useState("");

  // Handle AI project discussion
  const handleProjectDiscussion = () => {
    const aiMsg =
      "AI Project Note: This discussion is mainly about planning and aligning tasks for the project.";
    setMessages((prev) => [...prev, { id: Date.now(), sender: "AI", text: aiMsg }]);
  };

  // Handle AI smart reply
  const handleSmartReply = () => {
    const reply = "Smart Reply Suggestion: Sure, I’ll take care of that! ✅";
    setMessages((prev) => [...prev, { id: Date.now(), sender: "AI", text: reply }]);
  };

  // Handle AI icebreaker
  const handleIcebreaker = () => {
    const msg = `Hi ${newChatName || "there"}, how’s your day going?`;
    setIcebreaker(msg);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">💬 Smart Team Chat</h2>

      {/* Chat List Screen */}
      {screen === "chatList" && (
        <div className="card shadow p-3">
          <h4 className="mb-3">Chats</h4>
          <ul className="list-group">
            {dummyChats.map((chat) => (
              <li
                key={chat.id}
                className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                onClick={() => {
                  setSelectedChat(chat);
                  setMessages(initialMessages); // reset dummy messages
                  setScreen("chatWindow");
                }}
                style={{ cursor: "pointer" }}
              >
                <div>
                  <strong>{chat.name}</strong>
                  <div className="text-muted">{chat.lastMessage}</div>
                </div>
                <small>{chat.time}</small>
              </li>
            ))}
          </ul>
          <button
            className="btn btn-primary mt-3"
            onClick={() => setScreen("newChat")}
          >
            ➕ New Chat
          </button>
        </div>
      )}

      {/* Chat Window Screen */}
      {screen === "chatWindow" && (
        <div className="card shadow p-3">
          <h4 className="mb-3">Chat with {selectedChat?.name}</h4>
          <div
            className="border rounded p-3 mb-3 bg-light"
            style={{ height: "250px", overflowY: "auto" }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`mb-2 ${
                  msg.sender === "You"
                    ? "text-end"
                    : msg.sender === "AI"
                    ? "text-center"
                    : "text-start"
                }`}
              >
                <span
                  className={`badge ${
                    msg.sender === "You"
                      ? "bg-primary"
                      : msg.sender === "AI"
                      ? "bg-warning text-dark"
                      : "bg-secondary"
                  }`}
                >
                  {msg.sender}
                </span>
                <p className="d-inline ms-2">{msg.text}</p>
              </div>
            ))}
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-info" onClick={handleProjectDiscussion}>
              📌 Project Discussion
            </button>
            <button className="btn btn-success" onClick={handleSmartReply}>
              🤖 Smart Reply
            </button>
          </div>
          <button
            className="btn btn-outline-secondary mt-3"
            onClick={() => setScreen("chatList")}
          >
            ⬅ Back to Chats
          </button>
        </div>
      )}

      {/* New Chat Screen */}
      {screen === "newChat" && (
        <div className="card shadow p-3">
          <h4 className="mb-3">Start a New Chat</h4>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Enter participant name"
            value={newChatName}
            onChange={(e) => setNewChatName(e.target.value)}
          />
          <button className="btn btn-success mb-3" onClick={handleIcebreaker}>
            🌟 Generate Icebreaker
          </button>
          {icebreaker && (
            <div className="alert alert-info">
              <strong>AI Suggestion: </strong> {icebreaker}
            </div>
          )}
          <button
            className="btn btn-outline-secondary"
            onClick={() => setScreen("chatList")}
          >
            ⬅ Back to Chats
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
