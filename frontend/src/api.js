export const submitResponse = async (session, user, signal) => {
  await fetch("https://edwisely-g4y0.onrender.com/submit", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      session_code: session,
      user_id: user,
      signal: signal
    })
  });
};