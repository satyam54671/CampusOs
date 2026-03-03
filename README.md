# CampusOS - Exam Preparation System

A full-stack exam preparation system leveraging Gemini AI to generate structured, marks-aware answers for university exam questions.

## Features
- **AI Answer Generation**: Structured responses for 5 and 8-mark questions.
- **RAG Simulation**: Placeholder for document-aware retrieval.
- **Mentor Discovery**: List of faculty and experts.
- **Modern UI**: Built with Next.js 14, TailwindCSS, and Lucide icons.

## Project Structure
- `backend/`: FastAPI application.
- `frontend/`: Next.js 14 App Router application.

## Getting Started

### Backend Setup
1. `cd backend`
2. Create/update `.env` with your `GOOGLE_API_KEY`:
   ```env
   GOOGLE_API_KEY=your_gemini_api_key
   ```
3. Run the backend:
   ```bash
   source venv/bin/activate
   python main.py
   ```
   *Backend will run on http://localhost:8000*

### Frontend Setup
1. `cd frontend`
2. Install dependencies (if not already done): `npm install`
3. Run the dev server:
   ```bash
   npm run dev
   ```
   *Frontend will run on http://localhost:3000 (standard Next.js port)*

## Technologies Used
- **Backend**: FastAPI, Google Generative AI (Gemini 1.5 Pro).
- **Frontend**: Next.js 14, TailwindCSS, Lucide-React.
