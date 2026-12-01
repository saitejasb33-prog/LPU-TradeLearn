from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Create the FastAPI app
app = FastAPI(
    title="OptiStay AI Backend",
    description="Decision-support system for Team Ctrl Alt Defeat"
)

# Allow frontend to communicate with backend (CORS setup)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root endpoint: simple welcome message
@app.get("/")
def home():
    return {
        "status": "online",
        "message": "Welcome to OptiStay AI Backend",
        "team": "Ctrl Alt Defeat"
    }

# Health check endpoint: used to verify backend is working
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "stage": "Stage 1 - Project folders and basic setup"
    }
