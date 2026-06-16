# 🧮 Calculator App
 
A full-stack calculator built with *React* on the frontend and *Node.js/Express* on the backend. Supports standard arithmetic along with advanced operations like **square root**, **power**, and **percentage** — with clean symbol display and smart expression handling.
 
---
 
## ✨ Features
 
- Basic arithmetic — `+`, `-`, `*`, `/`
- Square root — displayed as `√(` for natural input
- Power of 2 — displayed as `²`
- Percentage — displayed as `%`
- Bracket support — `(` and `)`
- Auto `*` insertion — e.g. `9√(25)` becomes `9*√(25)` automatically
- Invalid expression handling — shows `Invalid Expression` instead of crashing
---
 
## 🧠 How Expression Handling Works
 
The core idea is maintaining **two representations** of every expression:
 
| What user sees | What gets evaluated |
|---|---|
| `9²` | `9**2` |
| `√(25)` | `Math.sqrt(25)` |
| `50%` | `50/100` |
 
Display stays clean and readable. Transformation happens only at the moment `=` is pressed, right before sending to the backend.
 
### Auto Operator Insertion
To prevent invalid expressions, the app automatically inserts `*` when needed:
- `9√(` → `9*√(`
- `)(` → `)*(`
- `²9` → `²*9`
- `%9` → `%*9`
---
 
## 🗂️ Project Structure
 
```
├── frontend/         # React app (Vite + Tailwind)
│   └── src/
│       └── App.jsx
├── backend/          # Express server
│   └── index.js
```
 
---
 
## 🚀 Getting Started
 
### Prerequisites
- Node.js installed
- npm or yarn
### Backend
```bash
cd backend
npm install
node index.js
```
Server runs on `http://localhost:8000`
 
### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on `http://localhost:5173`
 
---
 
## ⚙️ How the Backend Works
 
The backend receives a math expression as a string and evaluates it using JavaScript's `eval()` inside a `try/catch` block.
 
```javascript
app.post('/', (req, res) => {
    try {
        let result = eval(req.body.expression)
        if (result === undefined || result === null) return res.send("Invalid Expression")
        res.send(String(result))
    } catch (e) {
        res.send("Invalid Expression")
    }
})
```
 
All edge cases — unclosed brackets, double operators, invalid sequences — are caught here and return `"Invalid Expression"` to the frontend.
 
---
 
## 🛠️ Tech Stack
 
| Layer | Technology |
|---|---|
| Frontend | React, Tailwind CSS, Axios |
| Backend | Node.js, Express |
| Evaluation | JavaScript `eval()` |
 
---
 
## 📌 Design Decisions
 
- **Why `eval()` on backend?** Keeps frontend simple — no need for a custom expression parser. Backend acts as a safe evaluation layer.
- **Why transform on `=` press?** Display and evaluation are kept completely separate. User always sees friendly symbols, backend always gets valid JS.
- **Why auto-insert `*`?** Reduces user error naturally without blocking input or showing warnings.