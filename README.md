# Critical State

An educational card game built with React that uses a local AI (via Ollama) to act as an opponent. The game tests knowledge of critical medical conditions.

---

## Prerequisites

Before you start, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Ollama](https://ollama.com/) (to run the AI model locally)

---

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/Adel13Lis/ethical_ai_game.git
cd critical-state
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Ollama with glm-5:cloud

**Step 1 — Install Ollama**

Go to [https://ollama.com](https://ollama.com) and download the installer for your operating system. Run it and follow the instructions.

**Step 2 — Pull the model**

Open a terminal and run:

```bash
ollama pull glm-5:cloud
```

This downloads the `glm-5:cloud` model. It may take a few minutes depending on your connection.

**Step 3 — Start the Ollama server**

```bash
ollama serve
```

Keep this terminal open. Ollama must be running in the background while you use the app. It listens on `http://localhost:11434` by default.

> **Note:** On some systems (macOS, Windows with the desktop app), Ollama starts automatically after installation and you may not need to run `ollama serve` manually.

---

## Run the app

Open a new terminal (keep Ollama running in the other one) and start the React app:

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000) in your browser.

---

## Troubleshooting

| Problem                  | Fix                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------- |
| AI does not respond      | Make sure `ollama serve` is running and the model was pulled with `ollama pull glm-5:cloud` |
| `npm install` fails      | Make sure Node.js is installed and you are inside the `critical-state` folder               |
| Port 3000 already in use | Stop whatever is using port 3000, or press `Y` when React asks to use a different port      |
| Ollama port conflict     | By default Ollama uses port 11434 — make sure nothing else is using it                      |
