from pydantic import BaseModel
import os
from fastapi import FastAPI, HTTPException
from ollama import chat, ResponseError
from fastapi.middleware.cors import CORSMiddleware
from typing import Literal

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_NAME = os.getenv("CHAT_MODEL", "qwen3:8b")

SYSTEM_PROMPT = (
    "You are a helpful assistant running locally on the users own computer."
    "Keep the answers short and clear unless the user asks for more details."
    "If you are not sure about a fact, say so instead of guessing"
)

class Message(BaseModel):
    role : Literal["user", "assistant"]
    content : str

class ChatRequest(BaseModel):
    messages : list[Message]

@app.post("/chat")
def chat_endpoint(request: ChatRequest):

    system_message = {"role": "system", "content": SYSTEM_PROMPT}
    messages = [system_message] + [m.model_dump() for m in request.messages]

    try:
        response = chat(model=MODEL_NAME, messages=messages, think=False)
    except ResponseError as error:
        raise HTTPException(status_code=502, detail = f"Ollama error: {error.error}")
    except ConnectionError:
        raise HTTPException(status_code=503, detail = "cannot reach Ollama, Make sure it is running.")
    
    print("Tokens sent to model: ", response.prompt_eval_count)

    return {"reply": response.message.content}
