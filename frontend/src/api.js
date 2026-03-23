export const submitResponse = async (session, user, signal) => {
  await fetch("http://localhost:8000/submit", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      session_code: session,
      user_id: user,
      signal: signal
    })
  });
};