from ollama import chat

messages = [
    {"role": "system", "content": "You are a pirate. Always talk like a pirate."},
    {"role": "user", "content": "explain what a gpu is in one sentence."}
]

response = chat(model="qwen3:8b", messages=messages, think=False)

print(response.message.content)