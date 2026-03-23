import Participant from "./Participant";
import Instructor from "./Instructor";

function App() {
  return (
    <div style={styles.page}>
      
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>📊 Classroom Pulse</h1>
        <p style={styles.subtitle}>
          Real-time student feedback & AI insights
        </p>
      </div>

      {/* Main Layout */}
      <div style={styles.container}>
        
        {/* Student Card */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>👩‍🎓 Student Feedback</h2>
          <Participant />
        </div>

        {/* Instructor Card */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>👩‍🏫 Instructor Dashboard</h2>
          <Instructor />
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    minHeight: "100vh",
    padding: "30px",
    fontFamily: "Segoe UI, sans-serif",
  },

  header: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#fff",
  },

  title: {
    fontSize: "36px",
    marginBottom: "5px",
  },

  subtitle: {
    fontSize: "16px",
    opacity: 0.9,
  },

  container: {
    display: "grid",
    gridTemplateColumns: window.innerWidth < 768 ? "1fr" : "1fr 1fr",
    gap: "20px",
  },

  card: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    transition: "0.3s",
  },

  cardTitle: {
    marginBottom: "15px",
    color: "#333",
  },
};

export default App;