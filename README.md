# FoodShare

FoodShare is a smart food donation system that helps people share surplus food with their community. Donors can publish food listings, browse available donations, and manage the listings they have shared.

## Project structure

- `frontend/` contains the React and Vite application.
- `backend/` contains the Express API and MongoDB models.

The API provides account registration and sign-in, plus authenticated food donation listing, search, detail, update, and removal endpoints.

## Deploying on Vercel

Import the repository with its root directory set to the repository root. The root `vercel.json` configures the `backend` and `frontend` services: `/api/*` routes to the API, and all other paths route to the frontend.

Set `MONGODB_URL` and `JWT_SECRET` in the Vercel project's environment variables for the backend. The frontend uses the same deployment's `/api` route by default; do not set `VITE_API_BASE_URL` unless the API is hosted at a different base URL.
