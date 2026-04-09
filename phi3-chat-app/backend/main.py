from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI()

# Configuration CORS pour autoriser le frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Autorise toutes les origines en développement
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@app.post("/api/chat", response_model=ChatResponse)
def chat_with_phi3(request: ChatRequest):
    ollama_url = "http://localhost:11434/api/generate"
    payload = {
        "model": "phi3",
        "prompt": request.message,
        "stream": False
    }
    
    try:
        response = requests.post(ollama_url, json=payload)
        response.raise_for_status()
        data = response.json()
        return {"response": data.get("response", "")}
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=500, detail=f"Erreur avec Ollama: {str(e)}")
