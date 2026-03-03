import os
import google.generativeai as genai
from typing import Optional
from dotenv import load_dotenv

load_dotenv()

# Initialize Gemini
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

model = genai.GenerativeModel('gemini-1.5-pro')

def get_rag_context(subject: str, question: str) -> str:
    # Placeholder for actual RAG logic
    # In a real system, we'd search a vector DB or documents
    return f"Context related to {subject} for the question '{question}'. (Simulation: Key points from textbook...)"

async def generate_exam_answer(subject: str, question: str, marks: int) -> str:
    context = get_rag_context(subject, question)
    
    prompt = f"""
    You are an expert examiner for {subject}.
    Provide a high-quality, exam-ready answer for the following question:
    "{question}"
    The answer must be structured for a {marks}-mark question.
    
    Guidelines:
    - For 5 marks: 150-200 words, 3-5 bullet points.
    - For 8 marks: 300-400 words, introduction, detailed body with subheadings, and conclusion.
    - Ensure logical flow and technical accuracy.
    - Context provided: {context}
    
    Structure the response clearly using markdown formatting with headings.
    """
    
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return f"Error generating answer: {str(e)}"
