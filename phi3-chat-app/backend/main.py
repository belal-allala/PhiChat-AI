from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import logging
from contextlib import asynccontextmanager
from transformers import AutoModelForCausalLM, AutoTokenizer, pipeline
import torch

# Configuration du logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Variable globale pour le pipeline
text_generation_pipeline = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    global text_generation_pipeline
    model_id = "microsoft/Phi-3-mini-4k-instruct"
    
    logger.info(f"Chargement du modèle {model_id} en cours...")
    try:
        # Configuration automatique de l'appareil (device_map="auto")
        tokenizer = AutoTokenizer.from_pretrained(model_id)
        model = AutoModelForCausalLM.from_pretrained(
            model_id, 
            device_map="auto", 
            torch_dtype=torch.float16, 
            trust_remote_code=True
        )
        
        text_generation_pipeline = pipeline(
            "text-generation", 
            model=model, 
            tokenizer=tokenizer,
        )
        logger.info("✅ Modèle chargé en RAM avec succès et prêt à l'emploi.")
    except Exception as e:
        logger.error(f"❌ Erreur lors du chargement du modèle: {e}")
    
    yield
    
    # Nettoyage à la fermeture de l'application
    text_generation_pipeline = None

app = FastAPI(lifespan=lifespan)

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
    if text_generation_pipeline is None:
        raise HTTPException(status_code=503, detail="Le modèle n'est pas encore prêt ou n'a pas pu être chargé.")
        
    try:
        messages = [
            {"role": "user", "content": request.message},
        ]
        
        # Le tokenizer de Phi-3 applique le bon template
        prompt = text_generation_pipeline.tokenizer.apply_chat_template(
            messages, 
            tokenize=False, 
            add_generation_prompt=True
        )
        
        outputs = text_generation_pipeline(
            prompt, 
            max_new_tokens=512, 
            do_sample=True, 
            temperature=0.7,
            return_full_text=False
        )
        
        generated_text = outputs[0]["generated_text"]
        
        return {"response": generated_text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur lors de la génération avec Transformers: {str(e)}")
