import { useState } from "react";
import { submitResponse } from "./api";

export default function Participant() {
  const [session, setSession] = useState("");
  const [status, setStatus] = useState("");
  const user = Math.random().toString();

  const send = async (signal) => {
    if (!session) {
      alert("Enter session code");
      return;
    }

    await submitResponse(session, user, signal);
    setStatus(`✅ Sent: ${signal}`);
  };

  const createSession = async () => {
    const res = await fetch("http://127.0.0.1:8000/create-session", {
      method: "POST",
    });
    const data = await res.json();
    setSession(data.session_code);
    setStatus("🎯 New session created!");
  };

  return (
    <div>
      {/* Input */}
      <input
        placeholder="Enter session code"
        value={session}
        onChange={(e) => setSession(e.target.value)}
        style={styles.input}
      />

      {/* Create Session */}
      <button style={styles.createBtn} onClick={createSession}>
        🎯 Create Session
      </button>

      {/* Buttons */}
      <div style={styles.buttonContainer}>
        <button
          style={styles.btn}
          onClick={() => send("lost")}
          onMouseOver={(e) => (e.target.style.background = "#5a67d8")}
          onMouseOut={(e) => (e.target.style.background = "#667eea")}
        >
          😕 I'm Lost
        </button>

        <button
          style={styles.btn}
          onClick={() => send("fast")}
          onMouseOver={(e) => (e.target.style.background = "#5a67d8")}
          onMouseOut={(e) => (e.target.style.background = "#667eea")}
        >
          ⚡ Too Fast
        </button>

        <button
          style={styles.btn}
          onClick={() => send("got")}
          onMouseOver={(e) => (e.target.style.background = "#5a67d8")}
          onMouseOut={(e) => (e.target.style.background = "#667eea")}
        >
          👍 Got It
        </button>

        <button
          style={styles.btn}
          onClick={() => send("boring")}
          onMouseOver={(e) => (e.target.style.background = "#5a67d8")}
          onMouseOut={(e) => (e.target.style.background = "#667eea")}
        >
          😴 Boring
        </button>
      </div>

      {/* Status */}
      {status && <p style={styles.status}>{status}</p>}
    </div>
  );
}

const styles = {
  input: {
    padding: "12px",
    width: "100%",
    marginBottom: "10px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },

  createBtn: {
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "none",
    background: "#17a2b8",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
    width: "100%",
  },

  buttonContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  btn: {
    margin: "6px",
    padding: "12px 18px",
    borderRadius: "10px",
    border: "none",
    background: "#667eea",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
    transition: "0.3s",
  },

  status: {
    marginTop: "10px",
    textAlign: "center",
    color: "#333",
    fontWeight: "bold",
  },
};