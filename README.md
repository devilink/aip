# AI-Powered Agricultural Investment Platform

An innovative two-sided marketplace designed to connect farmers with investors, leveraging Artificial Intelligence for optimal matchmaking.

## Tech Stack
* **Frontend**: React (or Vanilla JS/HTML/CSS), designed with modern premium aesthetics (glassmorphism, animations).
* **Backend**: FastAPI (Python), providing high performance and auto-generated Swagger documentation.
* **Database**: PostgreSQL (via SQLAlchemy ORM).
* **AI/ML**: Scikit-Learn for intelligent project-investor matchmaking based on risk profiles, crop data, and historical yields.

## Core Features
1. **Farmer Onboarding**: Farmers can list their projects, crop types, land sizes, and funding goals.
2. **Investor Onboarding**: Investors set budgets, risk tolerances, and preferred agricultural sectors.
3. **Smart Matching Engine**: Cosine similarity algorithm analyzes multi-dimensional data to recommend projects to investors with a "Match Score".
4. **Transaction Cycle**: Track funding status and lifecycle of the agricultural harvest.

## Deployment Ready
The backend architecture supports environments like Heroku or Render with minimal configuration (`DATABASE_URL` environment variables).

## Project Structure
* `backend/`
  * `main.py` - FastAPI application entry point and routes
  * `database.py` - SQLAlchemy connection configuration (Using SQLite for local dev)
  * `models.py` - Database schema definitions
  * `schemas.py` - Pydantic models for request validation
  * `ml_recommender.py` - Scikit-learn matching logic
  * `seed.py` - Script to populate the database with test data
* `frontend/`
  * `src/App.jsx` - Main React application dashboard
  * `src/index.css` - Premium glassmorphism styling

## How to Run Locally

You will need two terminal windows: one for the Python backend and one for the React frontend.

### 1. Start the Backend
Navigate to the backend directory, install the Python dependencies, and start the FastAPI server:

```bash
cd backend

# Install dependencies
pip install fastapi uvicorn sqlalchemy pydantic scikit-learn pandas numpy joblib httpx

# Start the API server
python -m uvicorn main:app --reload
```
*The backend will be running at [http://localhost:8000](http://localhost:8000).*

### 2. Seed the Database (Initial Setup)
While the backend is running, open a new terminal window to run the seed script. This populates the database with dummy farmers, projects, and an investor so the AI has data to match against.

```bash
cd backend
python seed.py
```

### 3. Start the Frontend
In another terminal, navigate to the frontend directory, install the Node packages, and start the Vite development server:

```bash
cd frontend

# Install Node modules
npm install

# Start the frontend app
npm run dev
```
*The frontend dashboard will be available at [http://localhost:5173](http://localhost:5173).*
