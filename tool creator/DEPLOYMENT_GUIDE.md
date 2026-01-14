# Deployment Guide

## 1. Backend Deployment (Render.com)

1.  **Push your code to GitHub/GitLab.**
2.  **Create a New Web Service** on Render.
3.  **Connect your repository**.
4.  **Root Directory**: Set to `backend`.
5.  **Build Command**: `pip install -r requirements.txt`
6.  **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
7.  **Deploy**.
8.  **Copy the Backend URL** (e.g., `https://universal-ai-doc.onrender.com`).

## 2. Frontend Deployment (Vercel)

1.  **Create a New Project** on Vercel.
2.  **Connect your repository**.
3.  **Root Directory**: Set to `frontend`.
4.  **Environment Variables**:
    - Add a new variable: `VITE_API_URL`
    - Value: The Backend URL you copied earlier (e.g., `https://universal-ai-doc.onrender.com`).
5.  **Deploy**.

## Troubleshooting

-   **CORS Issues**: If the frontend cannot call the backend, ensure the backend is running and reachable. The current backend configuration allows all origins (`*`), so it should work out of the box.
-   **File Upload Limits**: Free tiers on Render/Vercel might have upload size limits.
