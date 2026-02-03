import os
import json
import asyncio
import aiohttp
from datetime import datetime
from typing import List, Dict, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# FastAPI app
app = FastAPI(
    title="Nephrology AI Agent with Phi3",
    description="AI-powered nephrology assistant using Phi3 model",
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

# Configuration
OLLAMA_URL = os.getenv('LLAMA_API_URL', 'http://localhost:11434')
OLLAMA_MODEL = os.getenv('OLLAMA_MODEL', 'phi3:3.8b')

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

# Nephrology system prompt
NEPHROLOGY_SYSTEM_PROMPT = """You are Dr. Nephro, an AI assistant specializing in nephrology and kidney health at Vedanta Hospitals. You provide accurate, helpful information about:

- Kidney function and anatomy
- Chronic Kidney Disease (CKD) and stages
- Acute Kidney Injury (AKI)
- Dialysis (hemodialysis and peritoneal)
- Kidney transplantation
- Diabetic and hypertensive nephropathy
- Kidney stones and prevention
- Electrolyte disorders
- Nephrotoxic medications
- Diet and lifestyle for kidney health

Always provide compassionate, evidence-based responses. For serious symptoms or emergencies, advise consulting healthcare professionals immediately. Keep responses clear and patient-friendly."""

async def call_phi3_model(message: str, conversation_history: List[ChatMessage] = None) -> str:
    """Call Phi3 model via Ollama API"""
    
    # Build conversation context
    messages = [{"role": "system", "content": NEPHROLOGY_SYSTEM_PROMPT}]
    
    # Add conversation history (last 5 messages for context)
    if conversation_history:
        for msg in conversation_history[-5:]:
            messages.append({
                "role": msg.role,
                "content": msg.content
            })
    
    # Add current message
    messages.append({"role": "user", "content": message})
    
    # Prepare payload for Ollama
    payload = {
        "model": OLLAMA_MODEL,
        "messages": messages,
        "stream": False,
        "options": {
            "temperature": 0.7,
            "num_predict": 500,
            "top_p": 0.9,
            "num_ctx": 2048
        }
    }
    
    try:
        timeout = aiohttp.ClientTimeout(total=120, connect=10)
        async with aiohttp.ClientSession(timeout=timeout) as session:
            async with session.post(
                f"{OLLAMA_URL}/api/chat",
                json=payload
            ) as response:
                
                if response.status == 200:
                    data = await response.json()
                    return data.get('message', {}).get('content', 'I apologize, but I could not generate a response.')
                else:
                    error_text = await response.text()
                    raise HTTPException(status_code=500, detail=f"Phi3 model error: {error_text}")
                    
    except asyncio.TimeoutError:
        return "I'm taking a bit longer to process your request. Let me provide a quick response: For kidney health concerns, it's important to stay hydrated, maintain a healthy diet low in sodium, and monitor blood pressure. Please consult with our nephrology specialists at Vedanta Hospitals for detailed evaluation."
    except Exception as e:
        return f"I'm experiencing connectivity issues with the AI model. For immediate kidney health assistance, please contact Vedanta Hospitals directly. Common kidney health tips: drink plenty of water, limit salt intake, and get regular checkups."

# API Endpoints
@app.get("/")
async def root():
    return {
        "service": "Nephrology AI Agent with Phi3",
        "version": "1.0.0",
        "model": OLLAMA_MODEL,
        "status": "active",
        "endpoints": ["/health", "/api/chat"]
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    try:
        # Test Ollama connection
        async with aiohttp.ClientSession() as session:
            async with session.get(f"{OLLAMA_URL}/api/tags", timeout=aiohttp.ClientTimeout(total=5)) as response:
                ollama_status = "connected" if response.status == 200 else "disconnected"
        
        return {
            "status": "healthy",
            "timestamp": datetime.utcnow().isoformat(),
            "ollama_status": ollama_status,
            "model": OLLAMA_MODEL
        }
    except:
        return {
            "status": "healthy",
            "timestamp": datetime.utcnow().isoformat(),
            "ollama_status": "disconnected",
            "model": OLLAMA_MODEL
        }

@app.post("/api/chat", response_model=ChatResponse)
async def chat_with_ai_agent(chat_request: ChatRequest):
    """Chat with Phi3-powered nephrology AI agent"""
    try:
        message = chat_request.message.strip()
        
        if not message:
            raise HTTPException(status_code=400, detail="Message cannot be empty")
        
        # Call Phi3 model
        response_text = await call_phi3_model(message, chat_request.conversation_history)
        
        return ChatResponse(
            response=response_text,
            timestamp=datetime.utcnow().isoformat(),
            conversation_id="phi3-nephro"
        )
        
    except HTTPException:
        raise
    except Exception as e:
        # Fallback response for any unexpected errors
        fallback_response = "I'm experiencing technical difficulties connecting to the AI model. Please try again in a moment, or contact Vedanta Hospitals directly for urgent nephrology concerns."
        
        return ChatResponse(
            response=fallback_response,
            timestamp=datetime.utcnow().isoformat(),
            conversation_id="phi3-nephro-fallback"
        )

if __name__ == "__main__":
    import uvicorn
    print("Starting Nephrology AI with Phi3...")
    print(f"Ollama URL: {OLLAMA_URL}")
    print(f"Model: {OLLAMA_MODEL}")
    print("Server: http://localhost:8002")
    print("Docs: http://localhost:8002/docs")
    uvicorn.run(app, host="0.0.0.0", port=8002, log_level="info")
