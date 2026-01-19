# WebDev AI Agent - Source Code

This project contains the source code for the "WebDev Assistant" AI agent described in the assignment blog post. It is divided into a backend (API) and a frontend (React UI).

## Project Structure

```
source_code/
├── backend/            # Node.js + Express Server
│   ├── agent.js        # Agent Logic and Mock Intelligence
│   ├── server.js       # API Entry point
│   └── package.json    # Backend dependencies
│
└── frontend/           # React + Vite Client
    ├── src/            # Components and Logic
    ├── package.json    # Frontend dependencies
    └── vite.config.js  # Build configuration
```

## How to Run

### Prerequisites
- Node.js installed on your machine.

### 1. Setup
1. Open a terminal and navigate to this folder (`source_code`).
2. Install all dependencies (backend and frontend):
   ```bash
   npm install
   ```

### 2. Start the Application
Start both the backend server and frontend client with a single command:
   ```bash
   npm start
   ```
   - The backend will run on `http://localhost:3001`
   - The frontend will open at `http://localhost:5173`

## Usage
- In the chat interface, try typing: **"Create a contact form"**.
- The agent will process the request and generate the React code, which will appear in the right-hand panel.
- Other supported keywords for this demonstration: "navbar", "card", "nav".
