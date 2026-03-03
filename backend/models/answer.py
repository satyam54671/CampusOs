from pydantic import BaseModel
from typing import List, Optional

class AnswerRequest(BaseModel):
    subject: str
    question: str
    marks: int # 5 or 8

class AnswerResponse(BaseModel):
    subject: str
    question: str
    marks: int
    structured_answer: str

class Mentor(BaseModel):
    id: int
    name: str
    subject: str
    years_of_experience: int
    specialization: str
    profile_image: Optional[str] = None
