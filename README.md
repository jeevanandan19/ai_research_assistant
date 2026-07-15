# AI Research Assistant Agent — Full Stack

A production-ready AI-powered research paper analyser built with **React + Node.js + Flask**.

## Architecture

```
┌─────────────────────┐     ┌──────────────────────┐     ┌─────────────────────────┐
│   React Frontend    │────▶│  Express API Server  │────▶│   Flask AI Engine       │
│   (Vite, port 3000) │◀────│  (Node.js, port 4000)│◀────│   (Python, port 5000)   │
│                     │     │                      │     │                         │
│  • Home Page        │     │  • /api/upload       │     │  • PyPDFLoader          │
│  • Upload Page      │     │  • /api/summarize    │     │  • HuggingFace Embed    │
│  • Dashboard        │     │  • /api/keywords     │     │  • FAISS Vector Store   │
│  • React Router     │     │  • /api/insights     │     │  • Gemini LLM           │
│  • react-markdown   │     │  • /api/ask          │     │  • LangChain RAG        │
│  • react-dropzone   │     │  • /api/chat-history │     │  • Auto model fallback  │
└─────────────────────┘     └──────────────────────┘     └─────────────────────────┘
```

## Project Structure

```
ai_research_assistant/
├── start_fullstack.bat          ← Start all 3 servers at once
│
├── client/                      ← React Frontend (Vite)
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── UploadPage.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── AiLoader.jsx
│   │   │   ├── KeywordCloud.jsx
│   │   │   └── MarkdownRenderer.jsx
│   │   └── services/
│   │       └── api.js           ← All axios API calls
│   ├── vite.config.js
│   └── package.json
│
├── server/                      ← Express API Server (Node.js)
│   ├── index.js
│   ├── routes/
│   │   ├── upload.js
│   │   ├── analysis.js
│   │   ├── chat.js
│   │   └── sessionInfo.js
│   ├── middleware/
│   │   ├── validateSession.js
│   │   └── errorHandler.js
│   ├── services/
│   │   └── flaskProxy.js        ← Proxies all AI calls to Flask
│   ├── .env
│   └── package.json
│
└── ai_research_assistant/       ← Flask AI Engine (Python)
    ├── app.py
    ├── .env                     ← GOOGLE_API_KEY goes here
    ├── modules/
    │   ├── llm_provider.py
    │   ├── pdf_loader.py
    │   ├── text_splitter.py
    │   ├── embeddings.py
    │   ├── vector_store.py
    │   ├── summarizer.py
    │   ├── keyword_extractor.py
    │   ├── rag_chain.py
    │   └── prompt_templates.py
    └── requirements.txt
```

## Quick Start

### 1. Install Python dependencies
In the root directory, activate the virtual environment and install dependencies:
```bash
# On Windows:
.venv\Scripts\activate
pip install -r requirements.txt

# On macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
```

### 2. Set your Gemini API key
Edit `.env` in the root directory:
```
GOOGLE_API_KEY=your_key_here
```
Free key: https://aistudio.google.com/app/apikey

### 3. Install Node.js dependencies
```bash
cd server  && npm install
cd ../client && npm install
```

### 4. Start everything
Double-click **`start_fullstack.bat`** — it launches all 3 servers and opens the browser.

Or manually in 3 terminals:
```bash
# Terminal 1 — Flask AI engine (in project root)
.venv\Scripts\activate
python app.py

# Terminal 2 — Express server
cd server && node index.js

# Terminal 3 — React dev server
cd client && npm run dev
```

Open: **http://localhost:3000**

## API Flow

```
Browser → React (3000) → Express (4000) → Flask (5000)
```

- Vite proxies `/api/*` → Express at port 4000
- Express validates requests and proxies to Flask at port 5000
- Flask runs all AI (embeddings, FAISS, LLM) and returns JSON
- Express passes response back to React

## Tech Stack

| Layer    | Technology |
|----------|-----------|
| Frontend | React 18, Vite, React Router, react-dropzone, react-markdown, react-hot-toast |
| Backend  | Node.js 24, Express 4, Multer, Axios |
| AI Engine| Python 3.13, Flask, LangChain 1.x, FAISS, HuggingFace, Google Gemini |
