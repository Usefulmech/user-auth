# Signup and Login

A small practice app with a FastAPI backend and a basic web frontend.

## Follow the belo instruction properly to run the project


# Pre-requsite for installing dependencies

Provide a virtual environment by creating and activating it using the provided terminal instruction:
```bash
python -m venv .venv

.venv\Scripts\activate.bat
``` 

Install the backend dependencies:

```bash
python -m pip install -r backend/requirements.txt
```

Start the backend:

```bash
python -m uvicorn backend.main:app --reload
```

Open `frontend/index.html` in VS Code and launch it with the Live Server extension.

## Database

Copy `.env.example` to `.env` and add your MySQL connection details. Create the database first; the app creates the `users` table when it starts.
