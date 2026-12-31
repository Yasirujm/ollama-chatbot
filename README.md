# ollama-chatbot

A chat app that runs **entirely on your own computer**. You type into a web page, and a large language model running locally through [Ollama](https://ollama.com) answers. No cloud service, no API key, no data leaves your machine.

This is a learning project, built step by step to understand how AI chat apps work end to end.

```
Browser (Next.js, port 3000) ──POST /chat──▶ Backend (FastAPI, port 8000) ──▶ Ollama (port 11434) ──▶ qwen3:8b
```

The browser never talks to Ollama directly; everything goes through the Python backend.

## Status

**Working now**
- Chat page with message bubbles; Enter or the Send button sends a message
- "Thinking..." indicator while the model answers
- Clear error messages when the backend or Ollama isn't running, or the model isn't downloaded
- Model name configurable via an environment variable

**Not yet**
- The bot does **not** remember earlier messages; each message is answered on its own (next step)
- Replies are shown as raw Markdown (you'll see `**bold**` symbols)
- No chat history saved between page reloads
- No streaming (the whole reply appears at once)

## Requirements

| What | Version | Notes |
|---|---|---|
| [Ollama](https://ollama.com/download) | recent | Runs the model locally |
| Python | 3.10+ | Developed on 3.14 |
| Node.js | 20.9+ | Required by Next.js 16 |
| Disk space | ~6 GB | Mostly the model |
| GPU | ~8 GB VRAM recommended | Developed on an RTX 3060 12 GB. Works on CPU only, but much slower |

## Setup (first time)

### 1. Ollama and the model

Install Ollama, make sure it is running (on Windows it starts in the system tray), then download the model:

```
ollama pull qwen3:8b
```

Check it works: `ollama run qwen3:8b`, ask something, then type `/bye`.

### 2. Backend

```
cd backend
python -m venv .venv
```

Activate the virtual environment:
- Windows (PowerShell): `.venv\Scripts\Activate.ps1`
- macOS / Linux: `source .venv/bin/activate`

Then install the packages:

```
pip install -r requirements.txt
```

### 3. Frontend

```
cd frontend
npm install
```

## Running

You need three things running at the same time:

1. **Ollama**: running in the background (check http://localhost:11434 says "Ollama is running")
2. **Backend**: in a terminal, from `backend/` with the virtual environment active:
   ```
   uvicorn app.main:app --reload
   ```
3. **Frontend**: in a second terminal, from `frontend/`:
   ```
   npm run dev
   ```

Open **http://localhost:3000** and start chatting.

The first message after starting can take 10–30 seconds while the model loads into memory. Later messages are much faster.

## Configuration

| Environment variable | Default | Meaning |
|---|---|---|
| `CHAT_MODEL` | `qwen3:8b` | Which Ollama model the backend uses. Must already be pulled. |

Example (PowerShell), set before starting the backend:

```
$env:CHAT_MODEL = "llama3.2"
```

## API

The backend has interactive docs at **http://localhost:8000/docs**, where you can send test messages without the frontend.

`POST /chat`

```json
// request
{ "message": "What is a GPU?" }

// response 200
{ "reply": "A GPU is ..." }
```

| Status | Meaning |
|---|---|
| 200 | OK |
| 422 | Request body has the wrong shape |
| 502 | Ollama returned an error (e.g. model not found; run `ollama pull <model>`) |
| 503 | Ollama is not reachable (start Ollama) |

## Troubleshooting

- **Red "Cannot reach the backend"** on the page: the backend isn't running. Start uvicorn.
- **Red "cannot reach Ollama"**: start the Ollama app.
- **"Ollama error: model ... not found"**: run `ollama pull qwen3:8b` (or the model in `CHAT_MODEL`).
- **CORS error in the browser console**: the backend only accepts requests from `http://localhost:3000`. Open the frontend at exactly that address.

## Project structure

```
backend/
  app/main.py         FastAPI app: POST /chat → Ollama
  requirements.txt    Python packages
  try_ollama.py       Small standalone script that talks to Ollama (practice)
frontend/
  app/page.tsx        The chat page
  app/layout.tsx      Page frame and title
```

## Roadmap

1. **V1**: basic chat (done)
2. **V1.1**: conversation memory (send the full history to the model)
3. **V2**: save chats in SQLite
4. **V3**: chat with your own PDF documents (RAG)
5. **V4**: multiple documents with citations
6. **V5**: fine-tuning experiments (LoRA / QLoRA)

## Tech stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS 4
- **Backend**: Python, FastAPI, Uvicorn, Pydantic, `ollama` Python client
- **Model**: `qwen3:8b` via Ollama

## License

MIT. See [LICENSE](LICENSE).
