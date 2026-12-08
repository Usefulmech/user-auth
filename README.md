# Personal Signup and Login

A minimal signup and login app with a separate FastAPI backend and plain HTML, CSS, and JavaScript frontend.

## Project folders

- `backend/` — FastAPI API, SQLite setup, user model, and `database.sql`.
- `frontend/` — standalone page, styles, and browser JavaScript.

## Run locally

From the project root, install the backend dependencies:

```bash
python -m pip install -r backend/requirements.txt
```

In one terminal, start the API:

```bash
python -m uvicorn backend.main:app --reload
```

In a second terminal, start a simple frontend web server:

```bash
python -m http.server 5500 --directory frontend
```

Open <http://127.0.0.1:5500>. The API is available at <http://127.0.0.1:8000>; its interactive documentation is at <http://127.0.0.1:8000/docs>.

The backend creates `backend/users.db` and its `users` table automatically on first run. The matching SQLite schema is in [backend/database.sql](backend/database.sql).

## Included

- Signup with a name, email, and password.
- Login with the registered email and password.
- Passwords stored as bcrypt hashes, never as plain text.
- Simple local CORS access for the frontend server on port 5500.

The login screen only confirms credentials for the current page; it does not create a persistent login session or provide protected account pages.
