from sqlalchemy import Column, Integer, String
from backend.database import Base

class Response(Base):
    __tablename__ = "responses"

    id = Column(Integer, primary_key=True)
    session_code = Column(String)
    user_id = Column(String)
    signal = Column(String)