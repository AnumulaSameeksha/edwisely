from fastapi import FastAPI, WebSocket
from backend.database import engine, SessionLocal
from backend.models import Base, Response
from backend.ai import generate_insight
Base.metadata.create_all(bind=engine)

app = FastAPI()

connections = {}
session_history = {}

def get_counts(session):
    db = SessionLocal()
    responses = db.query(Response).filter(Response.session_code == session).all()
    db.close()

    counts = {"lost": 0, "fast": 0, "got": 0, "boring": 0}
    for r in responses:
        counts[r.signal] += 1
    return counts

@app.post("/create-session")
def create_session():
    import random
    code = str(random.randint(1000, 9999))
    return {"session_code": code}

from pydantic import BaseModel

class SubmitRequest(BaseModel):
    session_code: str
    user_id: str
    signal: str

@app.post("/submit")
def submit(data: SubmitRequest):
    db = SessionLocal()

    existing = db.query(Response).filter_by(
        session_code=data.session_code,
        user_id=data.user_id
    ).first()

    if existing:
        existing.signal = data.signal
    else:
        db.add(Response(
            session_code=data.session_code,
            user_id=data.user_id,
            signal=data.signal
        ))

    db.commit()
    db.close()

    return {"status": "ok"}

@app.get("/summary/{session_code}")
def summary(session_code: str):
    history = session_history.get(session_code, [])

    if not history:
        return {"message": "No data"}

    last = history[-1]["counts"]

    total = sum(last.values())
    if total == 0:
        return {"message": "No responses"}

    max_signal = max(last, key=last.get)

    return {
        "total_responses": total,
        "most_common": max_signal,
        "final_counts": last
    }

@app.get("/results/{session_code}")
def results(session_code: str):
    return get_counts(session_code)

import asyncio
import time

@app.websocket("/ws/{session_code}")
async def websocket_endpoint(websocket: WebSocket, session_code: str):
    await websocket.accept()
    print("✅ WebSocket connected:", session_code)

    if session_code not in session_history:
        session_history[session_code] = []

    try:
        while True:
            counts = get_counts(session_code)
            insight = generate_insight(counts)

            # 📈 Store history
            session_history[session_code].append({
                "time": int(time.time()),
                "counts": counts
            })

            await websocket.send_json({
                "counts": counts,
                "insight": insight,
                "history": session_history[session_code][-10:]  # last 10 points
            })

            await asyncio.sleep(3)

    except Exception as e:
        print("❌ WS error:", e)



from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)