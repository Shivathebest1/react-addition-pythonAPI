# react-addition-pythonAPI

## Sumspace

A React calculator that sends addition and division requests to a FastAPI backend.

## Run the frontend

```sh
npm install
npm run dev
```

During local development, Vite proxies `/api` requests to
`http://localhost:9000`, so the browser does not need cross-origin CORS access.
The backend container must publish port 9000 to the host. To use a different
backend URL, set `VITE_API_BASE_URL` in a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:9000
```

When using a direct backend URL instead of the Vite proxy, configure FastAPI
CORS to allow the frontend's origin.

## FastAPI contract

The frontend makes `GET` requests to `/add` and `/divide` with `a` and `b`
query parameters, for example `GET /add?a=1&b=2`. Each endpoint should return
JSON with a numeric `result` property:

```json
{"result": 3}
```

Allow the frontend origin in your FastAPI CORS configuration when the frontend
and backend run on different origins. For local Vite development, the frontend
origin is usually `http://localhost:5173`.
