import React, { useState, useEffect } from "react";
import axios from "axios";

function Discussion() {
  const [threads, setThreads] = useState([]);
  const [selectedThread, setSelectedThread] = useState(null);
  const [newThreadTitle, setNewThreadTitle] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [providers, setProviders] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState(null);

  const token = localStorage.getItem("access_token");

  /* ---------------- FETCH THREADS ---------------- */
  const fetchThreads = async () => {
  try {
    const res = await axios.get(
      "http://localhost:8000/api/chat/threads/",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setThreads(res.data);
    setSelectedThread(res.data[0] || null);
  } catch (err) {
    console.error(err);
  }
};


useEffect(() => {
  if (token) fetchThreads();
}, [token]);

  /* ---------------- FETCH PROVIDERS ---------------- */
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/chat/providers/", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => setProviders(res.data))
      .catch(console.error);
  }, []);

  /* ---------------- CREATE THREAD ---------------- */
  const createThread = async () => {
    if (!newThreadTitle || !selectedProvider) return;

    try {
      const res = await axios.post(
        "http://localhost:8000/api/chat/threads/",
        { title: newThreadTitle, provider_id: selectedProvider.id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setThreads(prev => [...prev, res.data]);
      setNewThreadTitle("");
    } catch (err) {
      console.error(err);
    }
  };

  


  /* ---------------- SEND MESSAGE ---------------- */
  const postMessage = async () => {
    if (!newMessage || !selectedThread) return;

    try {
      const res = await axios.post(
        `http://localhost:8000/api/chat/threads/${selectedThread.id}/message/`,
        { message: newMessage },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const updated = {
        ...selectedThread,
        messages: [...(selectedThread.messages || []), res.data],
      };

      setSelectedThread(updated);
      setThreads(prev =>
        prev.map(t => (t.id === updated.id ? updated : t))
      );
      setNewMessage("");
    } catch (err) {
      console.error(err);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="flex h-[85vh] bg-gray-100 p-4 gap-4 rounded-xl">
      
      {/* THREAD LIST */}
      <div className="w-1/3 bg-white rounded-xl shadow-md flex flex-col">
        <h3 style={{ fontFamily: "Cormorant, serif" }} className="text-xl font-semibold p-4 border-b text-black">
          Conversations
        </h3>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {threads.map(thread => (
            <div
              key={thread.id}
              onClick={() => setSelectedThread(thread)}
              className={`p-3 rounded-lg cursor-pointer transition ${
                selectedThread?.id === thread.id
                  ? "bg-blue-100"
                  : "hover:bg-gray-100"
              }`}
            >
              <p  style={{ fontFamily: "Cormorant, serif" }} className="font-medium text-black">{thread.title}</p>
              <p  style={{ fontFamily: "Cormorant, serif" }} className="text-sm text-gray-600">
                {thread.provider_name || "Unassigned"}
              </p>
            </div>
          ))}
        </div>

        {/* CREATE THREAD */}
        <div className="p-3 border-t space-y-2">
          <select
            className="w-full p-2 border rounded text-black"
            onChange={e =>
              setSelectedProvider(
                providers.find(p => p.id === Number(e.target.value))
              )
            }
          >
            <option  value="">
              <h1 style={{ fontFamily: "Cormorant, serif" }} >Select Provider</h1>
              </option>
            {providers.map(p => (
              <option style={{ fontFamily: "Cormorant, serif" }}  key={p.id} value={p.id}>
                {p.username}
              </option>
            ))}
          </select>

          <input
            className="w-full p-2 border rounded text-black"
            placeholder="Thread title"
            value={newThreadTitle}
            onChange={e => setNewThreadTitle(e.target.value)}
          />

          <button
            onClick={createThread}
            className="w-full bg-blue-500 text-black py-2 rounded hover:bg-blue-600"
             style={{ fontFamily: "Cormorant, serif" }}
          >
            New Thread
          </button>
        </div>
      </div>

      {/* CHAT WINDOW */}
      <div className="flex-1 bg-white rounded-xl shadow-md flex flex-col">
        {selectedThread ? (
          <>
            <div className="p-4 border-b">
              <h3 className="text-lg font-semibold text-black">
                {selectedThread.title}
              </h3>
            </div>

            {/* MESSAGES */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {selectedThread.messages?.map(msg => (
                <div
                  key={msg.id}
                  className={`max-w-[70%] p-3 rounded-lg text-sm ${
                    msg.sender_role === "admin"
                      ? "bg-blue-500 text-black ml-auto"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  <p  style={{ fontFamily: "Cormorant, serif" }} className="font-semibold">{msg.sender_name}</p>
                  <p  style={{ fontFamily: "Cormorant, serif" }}>{msg.message}</p>
                  <span className="text-xs opacity-70">
                    {new Date(msg.created_at).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>

            {/* INPUT */}
            <div className="p-3 border-t flex gap-2">
              <input
                className="flex-1 p-2 border rounded text-black"
                placeholder="Type your message..."
                value={newMessage}
                onChange={e => setNewMessage(e.target.value)}
              />
              <button
                onClick={postMessage}
                className="bg-blue-500 text-black px-5 rounded hover:bg-blue-600"
              >
                Send
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-600">
            Select a thread to start chatting
          </div>
        )}
      </div>
    </div>
  );
}

export default Discussion;
