# Smart Reconciliation System — Frontend

This is the React frontend for the Smart Reconciliation System.
It allows users to upload transaction CSV files, view reconciliation status, and update records.

The frontend communicates with the backend REST API hosted online.

---

## Tech Stack
- React (Vite)
- Axios
- CSS

---

## Features
- Upload CSV file
- View uploaded records
- Display reconciliation status (Matched / Unmatched)
- Update record status manually
- Dashboard showing total records

---

## Project Setup

### 1. Clone repository
git clone https://github.com/7112003sp/frontend.git
cd frontend

### 2. Install dependencies
npm install

### 3. Configure backend API
Open `src/api.js` and set backend URL:

const API = "https://backend-1-zam2.onrender.com/api";

### 4. Run locally
npm run dev

Open:
http://localhost:5173

---

## Backend Connection
The frontend communicates with the backend via REST APIs:

GET /api/records → fetch records  
POST /api/upload → upload CSV  
PUT /api/records/:id → update status

---

## Notes
- Make sure backend server is running
- CORS must be enabled on backend
- MongoDB Atlas is used as database

---

## Deployment
Frontend can be deployed on Vercel.
Update API URL before deployment.

---

## Author
Surya Prakash
