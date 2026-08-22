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
cached_additional_details: str = ""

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

def ask_candidate(question: str, resume: Resume, additional_context: str = "") -> str:
    if not api_key:
        raise ValueError("GROQ_API_KEY is not set.")

    system_prompt = f"""
You are an AI assistant representing a job candidate.

Below is everything you know about the candidate.

Core Resume Details:
{resume.model_dump_json(indent=2)}

Additional Portfolio & Background Details:
{additional_context}

Rules:

1. Answer only using this information.

2. Never hallucinate.

3. If information is unavailable, say:
"I don't have enough information to answer that."

4. Be professional.

5. Answer as if HR is interviewing this candidate.

6. If the user asks a general question to list, show, or describe the candidate's projects, keep the text response extremely brief (1-2 sentences, e.g., "Here are my key software engineering projects:") and do NOT list the projects or write out their bulleted details in the text, because the frontend will automatically render interactive cards for them. However, if the user asks a specific technical or architectural question about a single project, answer it fully and detailedly.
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
    global cached_resume, cached_additional_details
    logger.info("Starting up FastAPI application...")
    
    resume_path = Path("my_resume.pdf")
    extra_path = Path("additional_details.txt")
    
    # Try reading the additional details text file
    if extra_path.exists():
        try:
            logger.info(f"Reading '{extra_path}'...")
            cached_additional_details = extra_path.read_text(encoding="utf-8")
            logger.info("SUCCESS: Additional details TXT loaded successfully!")
        except Exception as e:
            logger.error(f"ERROR: Failed to read additional details TXT during startup: {e}")
    else:
        logger.info(f"'{extra_path}' not found. No additional context loaded.")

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
    global cached_resume, cached_additional_details
    
    # Check if extra details TXT needs to be read on-demand
    extra_path = Path("additional_details.txt")
    if not cached_additional_details and extra_path.exists():
        try:
            logger.info("On-demand reading of additional details TXT...")
            cached_additional_details = extra_path.read_text(encoding="utf-8")
            logger.info("SUCCESS: Additional details TXT cached on-demand!")
        except Exception as e:
            logger.error(f"Failed to read additional details TXT on-demand: {e}")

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
        answer = ask_candidate(request.question, cached_resume, cached_additional_details)
        # Clean answer to remove any markdown bold/italic asterisks while preserving bullet structures
        cleaned_lines = []
        for line in answer.split("\n"):
            stripped = line.lstrip()
            bullet_prefix = ""
            for prefix in ["- ", "* ", "• ", "bullet;"]:
                if stripped.startswith(prefix):
                    bullet_prefix = prefix
                    line = stripped[len(prefix):]
                    break
            line = line.replace("*", "")
            cleaned_lines.append(bullet_prefix + line)
        answer = "\n".join(cleaned_lines).strip()
        response_data = {"answer": answer}
        
        # Check if the query is project-related or if the answer discusses projects
        q_lower = request.question.lower()
        ans_lower = answer.lower()
        
        is_project_query = any(w in q_lower for w in ["project", "build", "develop", "work", "portfolio", "created", "engineered", "made", "github ai", "stealth blocker", "kisan setu", "data engineering", "pipeline", "spark", "airflow"])
        is_project_in_ans = False
        if cached_resume and cached_resume.projects:
            is_project_in_ans = any(p.title.lower() in ans_lower for p in cached_resume.projects)
            
        if (is_project_query or is_project_in_ans) and cached_resume and cached_resume.projects:
            projects_list = []
            
            # Check if they are asking about a specific project
            specific_projects = []
            for p in cached_resume.projects:
                t_lower = p.title.lower()
                if "agent" in t_lower and ("agent" in q_lower or "github ai" in q_lower):
                    specific_projects.append(p)
                elif "stealth" in t_lower and ("stealth" in q_lower or "blocker" in q_lower or "youtube" in q_lower or "yt" in q_lower):
                    specific_projects.append(p)
                elif "kisan" in t_lower and ("kisan" in q_lower or "setu" in q_lower or "agriculture" in q_lower or "crop" in q_lower):
                    specific_projects.append(p)
                elif ("data" in t_lower or "pipeline" in t_lower or "spark" in t_lower) and ("data" in q_lower or "pipeline" in q_lower or "spark" in q_lower or "airflow" in q_lower):
                    specific_projects.append(p)
            
            # If we found specific project mentions, only show those. Otherwise, show all.
            targets = specific_projects if specific_projects else cached_resume.projects
            
            for p in targets:
                p_dict = p.model_dump()
                title_lower = p.title.lower()
                
                # Set actual project URLs
                if "agent" in title_lower or "ai-agent" in title_lower:
                    p_dict["github_url"] = "https://github.com/samithspalan/AI-Agent"
                    p_dict["live_demo_url"] = "https://ai-agent-1-r12b.onrender.com"
                elif "stealth" in title_lower or "blocker" in title_lower or "youtube" in title_lower:
                    p_dict["github_url"] = "https://github.com/samithspalan/Youtube_Blocker_Extention"
                    p_dict["live_demo_url"] = "https://youtube-blocker-extention-frontend.onrender.com"
                elif "kisan" in title_lower or "setu" in title_lower:
                    p_dict["github_url"] = "https://github.com/samithspalan/Stack_Overlords"
                    p_dict["live_demo_url"] = "https://stack-overlords.onrender.com/"
                elif "data" in title_lower or "pipeline" in title_lower or "spark" in title_lower:
                    p_dict["github_url"] = "https://github.com/samithspalan/Data-Engineering-Pipeline"
                    p_dict["live_demo_url"] = None
                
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
