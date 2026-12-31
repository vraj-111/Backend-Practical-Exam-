# 🚀 Node.js Practical Exam — JWT Login + Profile API

A JWT-based REST API for user registration, authentication and profile management, built with Node.js, Express.js and MongoDB.

## 1. 📋 Practical Exam Question

![Node.js Practical Exam Question](screenshots/exam-question.png)

## 2. 🎥 Project Demo Video

[Watch Project Demo Video](VIDEO_LINK_HERE)

## 3. 🌐 Live Deployment — Render

**Live API:** [https://backend-practical-exam.onrender.com/](https://backend-practical-exam.onrender.com/)

## 4. 📸 Postman API Testing Screenshots

### POST — User Registration
`POST /user/add`

Registration completed as reported; successful registration screenshot not provided.

### POST — User Login
`POST /user/Login` · `200 OK`

![POST Login](screenshots/post-login.png)

### GET — Auth Login / User Profile
`GET /user/authLogin` · `200 OK`

![GET Auth Login](screenshots/get-auth-login.png)

### PUT — Full Update
`PUT /user/update` · `200 OK`

![PUT Full Update](screenshots/put-full-update.png)

### PATCH — Partial Update
`PATCH /user/update` · `200 OK`

![PATCH Partial Update](screenshots/patch-partial-update.png)

### DELETE — Delete User
`DELETE /user/delete` · `200 OK`

![DELETE User](screenshots/delete-user.png)

### POST — Logout
`POST /user/logOut` · `200 OK`

![POST Logout](screenshots/post-logout.png)

### POST — Logout All
`POST /user/logOutAll`

Endpoint implemented; successful test screenshot not provided.

---

## 5. 🛠️ Technology Stack

- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Token (JWT)
- bcryptjs & dotenv
- Postman & Render

## 6. 📚 API Endpoints

| Method | Endpoint | Description | Authentication |
| --- | --- | --- | --- |
| POST | `/user/add` | Register user | No |
| POST | `/user/Login` | Login and generate JWT | No |
| GET | `/user/authLogin` | Fetch logged-in profile | Bearer token |
| PUT | `/user/update` | Full profile update | Bearer token |
| PATCH | `/user/update` | Partial profile update | Bearer token |
| DELETE | `/user/delete` | Delete logged-in user | Bearer token |
| POST | `/user/logOut` | Logout current session | Bearer token |
| POST | `/user/logOutAll` | Logout all sessions | Bearer token |

## 7. ⚙️ Local Setup

```bash
npm install
npm start
```

Create a local `.env` file with `PORT`, `MONGO_URI` and `JWT_SECRET`. Never commit actual credentials or tokens.

---

**Project:** Backend Practical Exam | **API Testing:** Postman | **Deployment:** Render
