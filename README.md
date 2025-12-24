# Nanny-Express-server

Koa + MongoDB API for the Nanny Express demo app.

## Quick start (local)

### Prerequisites
- Node (see `package.json` `engines.node`)
- A MongoDB instance (local or remote)

### Setup
1. Install dependencies:

   `npm install`

2. Create a `.env` file from `.env.example` and set:
   - `MONGODB_URI` (local MongoDB or MongoDB Atlas)
   - `PORT` (optional; defaults to `8080`)

3. Run the server:
   - Production: `npm start`
   - Dev (auto-reload): `npm run dev`

### Useful endpoints
- `GET /health` → `{ ok: true }`

## Deploy (Render + MongoDB Atlas)

This repository is **server-side** code and is suitable for deployment on **Render**.

### MongoDB Atlas
1. Create a free Atlas cluster.
2. Create a database user and allow your Render IP access (or `0.0.0.0/0` for a demo).
3. Copy your connection string and set it as `MONGODB_URI` in Render.

### Render service settings
- **Build command**: `npm install`
- **Start command**: `npm start`
- **Environment variables**:
  - `NODE_ENV=production`
  - `MONGODB_URI=...`
  - `CORS_ORIGIN=...` (optional; comma-separated list. If unset, all origins are allowed)

## Frontend

Navigate to [Nanny-Express-client](https://github.com/edgarcheverier/Nanny-Express-client) and follow its README to run the UI.

# Project Contributors
Edgar Cheverier - [Github](https://github.com/edgarcheverier) - [LinkedIn](https://es.linkedin.com/in/edgar-hugo-cheverier-aguilar-886b3a86)

Christopher Harju - [Github](https://github.com/CKGHarju) - [LinkedIn](https://www.linkedin.com/in/christopher-harju-909b2362/)   

Jon Portella - [Github](https://github.com/jportella93) - [LinkedIn](https://linkedin.com/in/jonportella)

- [Cristina Guimaraes](https://github.com/cristinaguimaraes), Original Project Idea

## Project status
This project is a fresh start of [Cristina Guimaraes](https://github.com/cristinaguimaraes/Nanny-Express-client) original Nanny-Express project. 
