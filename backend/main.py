import json
import os
import logging
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, status
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
from pydantic import BaseModel
from pypdf import PdfReader

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("backend")

load_dotenv()

# We will initialize the Groq client. If the key is not set, we'll log a warning.
api_key = os.getenv("GROQ_API_KEY")
if not api_key:
    logger.warning("GROQ_API_KEY environment variable is not set. The LLM calls will fail.")

client = Groq(api_key=api_key)
model = "openai/gpt-oss-120b"

app = FastAPI(title="AI Portfolio Backend")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Resume structured schema
class Experience(BaseModel):
    company: str | None = None
    role: str | None = None
    duration: str | None = None
    description: str | None = None
    skills_used: list[str] = []

class Project(BaseModel):
    title: str
    subtitle: str | None = None
    description: str
    skills: list[str] = []
    category: str | None = None
    github_url: str | None = None
    live_demo_url: str | None = None

class Resume(BaseModel):
    name: str | None = None
    email: str | None = None
    phone: str | None = None
    total_experience_years: float | None = None
    skills: list[str] = []
    experiences: list[Experience] = []
    education: list[str] = []
    projects: list[Project] = []
    certifications: list[str] = []

resume_schema = Resume.model_json_schema()

# Global variable to cache the parsed resume
cached_resume: Resume | None = None

class ChatRequest(BaseModel):
    question: str

# Helper functions for PDF reading and resume parsing
def read_pdf(file_path: Path) -> str:
    if not file_path.exists():
        raise FileNotFoundError(f"PDF file not found at {file_path}")
    
    reader = PdfReader(file_path)
    text = ""
    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            text += page_text + "\n"
    return text

def parse_resume(resume_text: str) -> Resume:
    if not api_key:
        raise ValueError("GROQ_API_KEY is not set.")

    system_prompt = f"""
    You are an expert resume parser.

    Extract information from the resume based on its meaning,
    not only based on exact section headings.

    Different resumes may use different headings.

    For example:
    - Experience
    - Professional Experience
    - Work History
    - Employment
    - Internships

    These may all contain relevant experience.

    Skills may also appear in the skills section, work experience,
    internships or projects.

    Return ONLY valid JSON matching this schema:

    {json.dumps(resume_schema)}

    Important rules:

    1. Do not invent information.
    2. If a value is not available, return null.
    3. If a list has no information, return an empty list.
    4. Include internships inside experiences.
    5. Extract skills mentioned across the entire resume.
    6. For projects, extract details like subtitle, description, skills used, and infer a clean category (e.g. 'AI & Automation', 'Browser Extensions', 'Web Applications').
    """
    
    user_prompt = f"""
    Parse the following resume:

    {resume_text}
    """
    
    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": user_prompt}
    ]
    
    # We use response_format JSON object as supported by Groq
    response = client.chat.completions.create(
        model=model,
        messages=messages,
        response_format={"type": "json_object"}
    )
    
    raw_output = response.choices[0].message.content
    logger.info(f"Groq parse raw output: {raw_output}")
    data = json.loads(raw_output)
    
    # Cast to Resume pydantic model
    return Resume(**data)

def ask_candidate(question: str, resume: Resume) -> str:
    if not api_key:
        raise ValueError("GROQ_API_KEY is not set.")

    system_prompt = f"""
You are an AI assistant representing a job candidate.

Below is everything you know about the candidate.

{resume.model_dump_json(indent=2)}

Rules:

1. Answer only using this information.

2. Never hallucinate.

3. If information is unavailable, say:
"I don't have enough information to answer that."

4. Be professional.

5. Answer as if HR is interviewing this candidate.
"""

    response = client.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": question}
        ]
    )
    return response.choices[0].message.content

# Startup event handler for performance caching
@app.on_event("startup")
def startup_event():
    global cached_resume
    logger.info("Starting up FastAPI application...")
    
    resume_path = Path("my_resume.pdf")
    
    # Check if PDF exists
    if not resume_path.exists():
        logger.warning(f"'{resume_path}' not found. Cannot parse and cache on startup. Please generate the PDF.")
        return

    # Check if API Key is set
    if not api_key:
        logger.warning("GROQ_API_KEY not set. Cannot call LLM to parse and cache resume on startup.")
        return

    try:
        logger.info(f"Reading '{resume_path}'...")
        resume_text = read_pdf(resume_path)
        logger.info("Parsing resume text into structured Resume model using Groq LLM...")
        cached_resume = parse_resume(resume_text)
        logger.info("SUCCESS: Resume parsed and cached successfully!")
    except Exception as e:
        logger.error(f"ERROR: Failed to parse and cache resume during startup: {e}", exc_info=True)

@app.get("/")
def home():
    status_msg = "loaded" if cached_resume is not None else "not loaded (or PDF/API key missing)"
    return {
        "message": "Ye home page hai",
        "resume_status": status_msg
    }

@app.get("/resume")
def get_resume():
    resume_path = Path("my_resume.pdf")
    if not resume_path.exists():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Resume PDF file not found.")
    return FileResponse(resume_path, media_type="application/pdf", filename="my_resume.pdf")

@app.post("/chat")
def chat(request: ChatRequest):
    global cached_resume
    
    # If the cache is empty (e.g. key was missing or server started before PDF was generated)
    if cached_resume is None:
        # Try parsing on demand if files are ready now
        resume_path = Path("my_resume.pdf")
        if not resume_path.exists():
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Resume PDF ('my_resume.pdf') is missing. Please generate it."
            )
        if not api_key:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="GROQ_API_KEY environment variable is missing. Please configure it in .env"
            )
        try:
            logger.info("On-demand parsing of resume PDF...")
            resume_text = read_pdf(resume_path)
            cached_resume = parse_resume(resume_text)
            logger.info("SUCCESS: Resume parsed and cached on-demand!")
        except Exception as e:
            logger.error(f"Failed to parse resume on-demand: {e}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to parse resume: {str(e)}"
            )

    try:
        answer = ask_candidate(request.question, cached_resume)
        response_data = {"answer": answer}
        
        # Check if the query is project-related
        q_lower = request.question.lower()
        if "project" in q_lower:
            if cached_resume and cached_resume.projects:
                projects_list = []
                for p in cached_resume.projects:
                    p_dict = p.model_dump()
                    title_lower = p.title.lower()
                    
                    # Add placeholder URLs if they are missing
                    if "github" in title_lower or "agent" in title_lower:
                        if not p_dict.get("github_url"):
                            p_dict["github_url"] = "https://github.com/samithspalan/github-ai-agent"
                    elif "stealth" in title_lower or "blocker" in title_lower:
                        if not p_dict.get("github_url"):
                            p_dict["github_url"] = "https://github.com/samithspalan/yt-stealth-blocker"
                        if not p_dict.get("live_demo_url"):
                            p_dict["live_demo_url"] = "https://yt-stealth-blocker.demo"
                    elif "kisan" in title_lower or "setu" in title_lower:
                        if not p_dict.get("github_url"):
                            p_dict["github_url"] = "https://github.com/samithspalan/kisan-setu"
                        if not p_dict.get("live_demo_url"):
                            p_dict["live_demo_url"] = "https://kisan-setu.demo"
                    
                    # Fallback GitHub URL
                    if not p_dict.get("github_url"):
                        p_dict["github_url"] = "https://github.com/samithspalan"
                        
                    projects_list.append(p_dict)
                response_data["projects"] = projects_list
                
        return response_data
    except Exception as e:
        logger.error(f"Failed to query LLM: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to query LLM: {str(e)}"
        )
