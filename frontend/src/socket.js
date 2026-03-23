export const connectSocket = (sessionCode, onMessage) => {
  const ws = new WebSocket(`wss://edwisely-g4y0.onrender.com/ws/${sessionCode}`);

  ws.onopen = () => {
    console.log("✅ WS Connected");
  };

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log("📊 DATA:", data);
    onMessage(data);
  };

  ws.onerror = (err) => {
    console.error("❌ WS Error:", err);
  };

  return ws;
};