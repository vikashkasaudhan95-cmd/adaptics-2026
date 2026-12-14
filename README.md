# Adaptics 2026 — Prototype & Pitch Workspace

A client-side web prototype and pitch workspace built for solo participation in the **Adaptics Open Innovation Hackathon**.
It lets you structure your problem statement, proposed solution, one-sentence summary, and prototype modules in the browser with automatic `localStorage`
persistence and zero external backend calls.

-------------------------

## Live Demo & Repository

- **Live Deployment:** `https://vikashkasaudhan95-cmd.github.io/adaptics-2026/`
- **GitHub Repository:** `https://github.com/vikashkasaudhan95-cmd/adaptics-2026`

------------------------------

## Problem & Proposed Solution

- **Problem:** Early-stage solo hackathon prototypes often stall during live demos or reviews due to missing backend setup, broken API endpoints,
  or lost draft progress.
- **Solution:** A lightweight, zero-backend browser workspace where you can capture pitch details, track prototype module readiness,
  preview an evaluator-style summary card in real time, export state as JSON, and reset demo data anytime.

---------------

## Key Features

- **Live Evaluator Preview:** Real-time preview card displaying project title, solo participant details, domain, tech area, one-sentence summary,
  problem statement, proposed solution, and prototype modules.
- **Prototype Module Tracker:** Add modules/milestones, update status (`Ready`, `In Progress`, `Planned`), and remove items with automatic
  readiness percentage calculation.
- **Client-Side Persistence (`localStorage`):** Automatically saves edits and module updates under `adaptics_2026_prototype_state_v1` so refreshing
  or hosting on GitHub Pages preserves state without backend dependencies.
- **JSON Export & Demo Reset:** Export current prototype state to `adaptics-2026-prototype.json` or reset back to default demo values.

-------------

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **State Persistence:** Browser `localStorage` & JSON export
- **Local Development:** VS Code with Live Server
- **Hosting:** GitHub Pages

--------------------

## Project Structure

```text
├── index.html   # Entry point, form controls, and live evaluator preview layout
├── styles.css   # Responsive layout and component styling
├── app.js       # State management, localStorage persistence, readiness score, and JSON export
└── README.md    # Project documentation
