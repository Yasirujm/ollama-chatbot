from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Hello from the backend"}

@app.get("/hello/{name}")
def greeting(name):
    return {"Greetings" : f"Hello from {name}"}