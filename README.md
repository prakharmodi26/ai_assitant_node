# Minimal Chatbot

A bare-bones chatbot UI built with Next.js, Tailwind, and the Vercel AI SDK. Type a message, get a response—no tools, tasks, or extra screens.

## Setup

1) Install deps:
```bash
npm install
```
2) Configure the model (defaults to a local Ollama-style endpoint):
```env
# .env
AI_API_BASE=http://localhost:11434/v1
AI_MODEL_NAME=qwen3
AI_API_KEY=ollama
```
3) Run the dev server:
```bash
npm run dev
```
Then open http://localhost:3000 and start chatting.
