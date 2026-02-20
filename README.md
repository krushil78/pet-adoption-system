🐾 Pet Adoption Management System

A full-stack MERN application where users can browse pets, apply for adoption, and admins manage pets and adoption requests.

---

## 🚀 Tech Stack

### Backend
- Node.js
- Express
- MongoDB
- JWT Authentication
- Role-Based Authorization
- Cloudinary (Image Upload)

### Frontend
- React (Vite)
- React Router
- Axios
- React Query
- Tailwind CSS

---

## 👥 Roles

- **Visitor** – Browse pets, search, filter, pagination.
- **User** – Register/Login, apply for adoption, view application status.
- **Admin** – CRUD pets, upload images, approve/reject applications.

---

## 📦 Installation

### 1️⃣ Clone Repository

```bash
git clone <repo-url>
cd pet-adoption-system
🔧 Backend Setup
cd backend
npm install
npm run dev

Create a .env file using .env.example.

Backend runs on:

http://localhost:5000
🎨 Frontend Setup
cd frontend
pnpm install
pnpm dev

Frontend runs on:

http://localhost:5173
🌍 Environment Variables

Backend requires:

PORT=
MONGO_URI=
JWT_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

Frontend requires:

VITE_API_URL=http://localhost:5000/api
📸 Image Upload

Images are uploaded to Cloudinary and stored as secure URLs in MongoDB.

📌 Features

JWT Authentication

Role-Based Access Control

Search, Filter & Pagination

Cloudinary Image Upload

Adoption Approval Workflow

Responsive UI

👨‍💻 Author

Krushil Dhodapkar


---

# ✅ Final Repo Structure (One Repo)


pet-adoption-system/
│
├── backend/
│ ├── src/
│ ├── .env.example
│ └── package.json
│
├── frontend/
│ ├── src/
│ ├── .env.example
│ └── package.json
│
└── README.md