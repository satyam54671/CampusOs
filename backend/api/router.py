from fastapi import APIRouter, HTTPException
from models.answer import AnswerRequest, AnswerResponse, Mentor
from services.gemini import generate_exam_answer
from typing import List

router = APIRouter()

# Static mentors data for now
mentors_data = [
    {
        "id": 1,
        "name": "Dr. Alice Smith",
        "subject": "Computer Science",
        "years_of_experience": 10,
        "specialization": "Artificial Intelligence",
        "profile_image": "https://randomuser.me/api/portraits/women/1.jpg"
    },
    {
        "id": 2,
        "name": "Prof. Bob Johnson",
        "subject": "Mathematics",
        "years_of_experience": 15,
        "specialization": "Calculus & Algebra",
        "profile_image": "https://randomuser.me/api/portraits/men/2.jpg"
    },
    {
        "id": 3,
        "name": "Dr. Clara Rose",
        "subject": "Physics",
        "years_of_experience": 8,
        "specialization": "Quantum Mechanics",
        "profile_image": "https://randomuser.me/api/portraits/women/3.jpg"
    }
]

@router.post("/generate-answer", response_model=AnswerResponse)
async def post_generate_answer(request: AnswerRequest):
    if request.marks not in [5, 8]:
        raise HTTPException(status_code=400, detail="Marks must be either 5 or 8.")
    
    structured_answer = await generate_exam_answer(request.subject, request.question, request.marks)
    
    return AnswerResponse(
        subject=request.subject,
        question=request.question,
        marks=request.marks,
        structured_answer=structured_answer
    )

@router.get("/mentors", response_model=List[Mentor])
async def get_mentors():
    return [Mentor(**m) for m in mentors_data]
