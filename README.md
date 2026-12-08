# Signup and Login

A small practice app with a FastAPI backend and a basic web frontend.

## Run

Install the backend dependencies:

```bash
python -m pip install -r backend/requirements.txt
```

Start the backend and frontend in separate terminals:

```bash
python -m uvicorn backend.main:app --reload
```

```bash
python -m http.server 5500 --directory frontend
```

Open <http://127.0.0.1:5500>.

## Database

Copy `.env.example` to `.env` and add your MySQL connection details. Create the database first; the app creates the `users` table when it starts.
