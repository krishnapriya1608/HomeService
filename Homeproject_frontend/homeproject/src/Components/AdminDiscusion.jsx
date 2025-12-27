import React, { useEffect, useState } from "react";
import axios from "axios";

function ServiceDiscussion() {
  const [threads, setThreads] = useState([]);
  const [replyText, setReplyText] = useState({}); // store reply per thread
  const token = localStorage.getItem("access_token");

  // Fetch threads for this service provider
  useEffect(() => {
    const fetchThreads = async () => {
  try {
    const res = await axios.get(
      "http://localhost:8000/api/chat/provider/threads/",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setThreads(res.data);  // only threads assigned to this provider
  } catch (err) {
    console.error("Failed to fetch threads:", err);
  }
};


    fetchThreads();

    const interval = setInterval(fetchThreads, 5000);
    return () => clearInterval(interval);
  }, []);

  // Send reply to a specific thread
  const sendReply = async (threadId) => {
  if (!replyText[threadId]) return;

  try {
    const res = await axios.post(
      `http://localhost:8000/api/chat/provider/threads/${threadId}/reply/`,
      { message: replyText[threadId] },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setThreads(prev =>
      prev.map(t =>
        t.id === threadId ? { ...t, messages: [...t.messages, res.data] } : t
      )
    );

    setReplyText({ ...replyText, [threadId]: "" });
  } catch (err) {
    console.error("Failed to send reply:", err);
  }
};

 return (
  <div className="bg-white rounded-xl shadow p-6">
    <h2 style={{ fontFamily: "Cormorant, serif" }}  className="text-xl font-semibold mb-4">User Conversations</h2>

    {threads.length === 0 && (
      <p style={{ fontFamily: "Cormorant, serif" }}  className="text-gray-500">No conversations yet</p>
    )}

    <div className="space-y-6 max-h-[70vh] overflow-y-auto">
      {threads.map((thread) => (
        <div
          key={thread.id}
          className="border rounded-lg p-4 bg-gray-50"
        >
          <h4 style={{ fontFamily: "Cormorant, serif" }}  className="font-semibold text-blue-600 mb-2">
            {thread.title}
            <span style={{ fontFamily: "Cormorant, serif" }}  className="text-sm text-gray-500 ml-2">
              (User: {thread.user_name})
            </span>
          </h4>

          {/* Messages */}
          <div className="space-y-2 max-h-[250px] overflow-y-auto mb-3">
            {thread.messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-2 rounded-md text-sm max-w-[80%] ${
                  msg.sender_role === "provider"
                    ? "bg-blue-500 text-black ml-auto"
                    : "bg-white border"
                }`}
              >
                <p style={{ fontFamily: "Cormorant, serif" }}  className="font-medium">{msg.sender_name}</p>
                <p style={{ fontFamily: "Cormorant, serif" }} >{msg.message}</p>
              </div>
            ))}
          </div>

          {/* Reply */}
          <div className="flex gap-2">
            <input
              type="text"
              className="flex-1 border rounded px-3 py-2"
              placeholder="Type a reply..."
              value={replyText[thread.id] || ""}
              onChange={(e) =>
                setReplyText({
                  ...replyText,
                  [thread.id]: e.target.value,
                })
              }
            />
            <button
              onClick={() => sendReply(thread.id)}
              className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
              style={{ fontFamily: "Cormorant, serif" }} 
            >
              Send
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

}

export default ServiceDiscussion;
