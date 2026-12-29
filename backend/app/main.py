from fastapi import FastAPI
from pydantic import BaseModel
from ollama import chat

app = FastAPI()

class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
def chat_endpoint(request: ChatRequest):
    messages = [{"role": "user", "content": request.message}]
    response = chat(model="qwen3:8b", messages=messages, think=False)
    return {"reply": response.message.content}
    