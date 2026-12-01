# OptiStay AI

**Team:** Ctrl Alt Defeat  
**Tagline:** Turning volatile hospitality demand into better operational decisions with predictive intelligence and what-if simulation.

---

## 1. Project Overview

OptiStay AI is an AI-powered decision-support system built for hotels and restaurants. Instead of just showing past records or acting as a basic booking portal, it translates raw demand data into practical operational actions:

**Data → Prediction → Recommendation → Action**

It helps managers answer:
- How many guests are likely to arrive?
- How many staff members should be scheduled?
- How much food should the kitchen prepare?
- How much inventory is needed?
- What happens if unexpected events occur (festivals, bad weather, holidays)?

---

## 2. Project Structure

```text
optistay-ai/
│
├── frontend/             # React / Next.js Dashboard
├── backend/              # Python FastAPI Server
│   ├── main.py           # Application entry point
│   └── requirements.txt  # Python dependencies
│
├── .gitignore
└── README.md
```

---

## 3. Tech Stack

- **Backend:** Python + FastAPI
- **Frontend:** React / Vite / Tailwind CSS
- **Database:** PostgreSQL
- **Decision Engine:** Python (Baseline rules + Predictive calculations + What-If Simulation)

---

## 4. How to Run (Stage 1)

### Backend Setup:
1. Open terminal and navigate to `optistay-ai/backend`:
   ```bash
   cd optistay-ai/backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
4. Open your browser at:
   - `http://127.0.0.1:8000` (Welcome message)
   - `http://127.0.0.1:8000/docs` (Interactive Swagger API documentation)
