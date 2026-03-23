import { useState } from "react";
import { connectSocket } from "./socket";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer,
  LineChart, Line, Legend
} from "recharts";

export default function Instructor() {
  const [session, setSession] = useState("");
  const [data, setData] = useState([]);
  const [insight, setInsight] = useState("");
  const [connected, setConnected] = useState(false);
  const [history, setHistory] = useState([]);
  const [summary, setSummary] = useState(null);

  const start = () => {
    if (!session) {
      alert("Enter session code");
      return;
    }

    connectSocket(session, (msg) => {
      const counts = msg.counts;

      const total =
        counts.lost + counts.fast + counts.got + counts.boring || 1;

      setData([
        { name: "Lost", value: counts.lost, percent: ((counts.lost / total) * 100).toFixed(1) },
        { name: "Fast", value: counts.fast, percent: ((counts.fast / total) * 100).toFixed(1) },
        { name: "Got", value: counts.got, percent: ((counts.got / total) * 100).toFixed(1) },
        { name: "Boring", value: counts.boring, percent: ((counts.boring / total) * 100).toFixed(1) }
      ]);

      setInsight(msg.insight);

      if (msg.history) {
        const trend = msg.history.map((h, i) => ({
          time: i,
          lost: h.counts.lost,
          fast: h.counts.fast,
          got: h.counts.got,
          boring: h.counts.boring
        }));
        setHistory(trend);
      }
    });

    setConnected(true);
  };

  // 📄 Export Report
  const exportReport = () => {
    const report = `
CLASSROOM PULSE REPORT

Session: ${session}

Total Responses: ${summary?.total_responses}
Most Common: ${summary?.most_common}

AI Insight:
${insight}
`;

    const blob = new Blob([report], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "report.txt";
    link.click();
  };

  return (
    <div>
      {/* Top Controls */}
      <div style={styles.top}>
        <input
          placeholder="Enter session code"
          value={session}
          onChange={(e) => setSession(e.target.value)}
          style={styles.input}
        />

        <button style={styles.startBtn} onClick={start}>
          {connected ? "🟢 Connected" : "Start"}
        </button>

        <button
          style={styles.summaryBtn}
          onClick={async () => {
            const res = await fetch(`http://127.0.0.1:8000/summary/${session}`);
            const data = await res.json();
            setSummary(data);
          }}
        >
          📊 Summary
        </button>

        <button style={styles.exportBtn} onClick={exportReport}>
          📄 Export
        </button>
      </div>

      {/* 📊 Bar Chart */}
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value, name, props) => `${value} (${props.payload.percent}%)`} />
            <Bar dataKey="value" fill="#667eea" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 📈 Trend Chart */}
      <h3 style={{ marginTop: "20px" }}>📈 Trend Over Time</h3>
      <div style={{ width: "100%", height: 250 }}>
        <ResponsiveContainer>
          <LineChart data={history}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="lost" stroke="#ff4d4f" />
            <Line type="monotone" dataKey="fast" stroke="#faad14" />
            <Line type="monotone" dataKey="got" stroke="#52c41a" />
            <Line type="monotone" dataKey="boring" stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 🤖 Insight */}
      <div style={styles.insightBox}>
        <h3>🤖 AI Insight</h3>
        <p>{insight || "Waiting for data..."}</p>
      </div>

      {/* 📊 Summary */}
      {summary && (
        <div style={styles.summaryBox}>
          <h3>📊 Session Summary</h3>
          <p>Total Responses: {summary.total_responses}</p>
          <p>Most Common: {summary.most_common}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  top: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
    flexWrap: "wrap",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  startBtn: {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    background: "#28a745",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },
  summaryBtn: {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    background: "#007bff",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },
  exportBtn: {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    background: "#6c757d",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },
  insightBox: {
    marginTop: "15px",
    padding: "15px",
    background: "#f8f9fa",
    borderRadius: "10px",
  },
  summaryBox: {
    marginTop: "15px",
    padding: "15px",
    background: "#e6f7ff",
    borderRadius: "10px",
  },
};