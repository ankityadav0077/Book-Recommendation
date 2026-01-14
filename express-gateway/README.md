## Express gateway + Python recommender microservice

This repo already contains a Python/Flask app that loads the model artifacts (`*.pkl`). This folder adds a small Express server that calls the Python service and exposes stable `/api/*` endpoints for your Node app/UI.

### 1) Start the Python microservice (Flask)

From the project root:

```powershell
cd .\book-recommender-system-master\
python -m pip install -r requirements.txt
python .\app.py
```

Python will run on `http://127.0.0.1:5000` by default.

### 2) Start the Express gateway

In a second terminal:

```powershell
cd .\express-gateway\
npm install
$env:PY_API_URL="http://127.0.0.1:5000"
$env:PORT="3000"
npm start
```

Express will run on `http://127.0.0.1:3000`.

### 3) Try the API

- `GET http://127.0.0.1:3000/api/health`
- `GET http://127.0.0.1:3000/api/popular`
- `POST http://127.0.0.1:3000/api/recommend`

Example body:

```json
{ "title": "The Da Vinci Code", "k": 4 }
```

