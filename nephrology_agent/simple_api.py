import os
import json
from datetime import datetime
from typing import List, Dict, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Simple FastAPI app
app = FastAPI(
    title="Simple Nephrology API",
    description="Simplified nephrology chat API for testing",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class ChatMessage(BaseModel):
    role: str
    content: str
    timestamp: Optional[str] = None

class ChatRequest(BaseModel):
    message: str
    conversation_history: Optional[List[ChatMessage]] = []

class ChatResponse(BaseModel):
    response: str
    timestamp: str
    conversation_id: Optional[str] = None

# Simple nephrology knowledge base
NEPHROLOGY_RESPONSES = {
    "hello": "Hello! I'm Dr. Nephro, your AI assistant for kidney health. How can I help you today?",
    "kidney": "The kidneys are vital organs that filter waste and excess water from your blood to form urine. They also help regulate blood pressure and produce red blood cells.",
    "ckd": "Chronic Kidney Disease (CKD) is a long-term condition where the kidneys gradually lose function over time. Early stages often have no symptoms, which is why regular testing is important.",
    "dialysis": "Dialysis is a treatment that removes waste products and excess fluid from the blood when the kidneys can no longer do this effectively. There are two main types: hemodialysis and peritoneal dialysis.",
    "symptoms": "Common kidney disease symptoms include: fatigue, swelling in legs/ankles/feet, changes in urination, shortness of breath, nausea, and high blood pressure.",
    "default": "I'm here to help with kidney health questions. You can ask me about kidney function, chronic kidney disease, dialysis, symptoms, or general kidney care."
}

def get_nephrology_response(message: str) -> str:
    """Generate a simple response based on keywords"""
    message_lower = message.lower()
    
    for keyword, response in NEPHROLOGY_RESPONSES.items():
        if keyword in message_lower:
            return response
    
    return NEPHROLOGY_RESPONSES["default"]

# API Endpoints
@app.get("/")
async def root():
    return {
        "service": "Simple Nephrology AI API",
        "version": "1.0.0",
        "status": "active",
        "endpoints": ["/health", "/api/chat"]
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}

@app.post("/api/chat", response_model=ChatResponse)
async def chat_with_ai_agent(chat_request: ChatRequest):
    """Simple chat endpoint for testing"""
    try:
        message = chat_request.message
        response_text = get_nephrology_response(message)
        
        return ChatResponse(
            response=response_text,
            timestamp=datetime.utcnow().isoformat(),
            conversation_id="simple-test"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    print("Starting Simple Nephrology API...")
    print("Server: http://localhost:8002")
    print("Docs: http://localhost:8002/docs")
    uvicorn.run(app, host="0.0.0.0", port=8002, log_level="info")
