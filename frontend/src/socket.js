export const connectSocket = (sessionCode, onMessage) => {
  const ws = new WebSocket(`ws://127.0.0.1:8000/ws/${sessionCode}`);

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