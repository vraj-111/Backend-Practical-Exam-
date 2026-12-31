# Practical of Backend

A Node.js REST API for registering users, managing profiles and signing out of one or all sessions. Express handles HTTP requests, Mongoose stores users in MongoDB, bcryptjs hashes passwords and jsonwebtoken signs session tokens.

RENDER URL : - https://backend-practical-exam.onrender.com/

VIDEO LINK : - https://drive.google.com/file/d/1LtZ5kKl4vmwBwtZJY21NcYssH-okGMW4/view?usp=drive_link

Question Image : -
<img width="1917" height="1003" alt="Screenshot 2026-12-29 161210" src="https://github.com/user-attachments/assets/be39a65f-eca6-4916-bee8-d351c47698b7" />


## Run locally

Install Node.js with npm and start MongoDB locally or use a hosted MongoDB database. From the directory containing `server.js`, install the locked dependencies.

```sh
npm ci
```

For a fresh checkout, create a private `.env` in the project root. Keep any existing working configuration. Replace the example secret with a long random value and keep credentials out of version control.

```dotenv
PORT=5003
MONGO_URI=mongodb://127.0.0.1:27017/practical_backend
JWT_SECRET=replace_with_a_random_secret
```

Run `npm run dev` for automatic restarts with nodemon or `npm start` for a normal start. The server connects to MongoDB before listening. If `PORT` is omitted, it defaults to `5003`.

Open [http://localhost:5003/](http://localhost:5003/) to check the server. Adjust the port if you configured a different one.

## API reference

All paths are relative to the server URL. Send JSON bodies with `Content-Type: application/json`. Field names are case-sensitive.

| Method | Path | Bearer token | Request body | Success |
| --- | --- | --- | --- | --- |
| GET | `/` | No | None | 200 · Server greeting |
| POST | `/user/add` | No | All five profile fields | 201 · New user |
| POST | `/user/Login` | No | `Email`, `Password` | 200 · User and token |
| GET | `/user/authLogin` | Yes | None | 200 · Current user |
| PATCH | `/user/update` | Yes | One or more profile fields | 200 · Updated user |
| PUT | `/user/update` | Yes | All five profile fields | 200 · Updated user |
| POST | `/user/logOut` | Yes | None | 200 · Current token revoked |
| POST | `/user/logOutAll` | Yes | None | 200 · All tokens revoked |
| DELETE | `/user/delete` | Yes | None | 200 · Current account permanently deleted |

## Try the API in Postman

### 1. Register a test account

<img width="1917" height="1015" alt="Screenshot 2026-12-31 174117" src="https://github.com/user-attachments/assets/c561992b-18c9-4122-a6e6-6c271be5fd6a" />


Send `POST /user/add` with the following raw JSON. The same body format works for `PUT /user/update`.

```json
{
  "Name": "Demo User",
  "Email": "demo@example.com",
  "Password": "ExampleOnly_42!",
  "Address": "Ahmedabad",
  "Phone": 9000000000
}
```

All five fields are required. The model trims the name and email, lowercases the email and requires a unique email address. It stores the phone as a number and rejects the literal word `password` in any letter case. The server sets `isVerified` to `false` by default and records creation and update timestamps.

### 2. Sign in
<img width="1917" height="995" alt="Screenshot 2026-12-31 171134" src="https://github.com/user-attachments/assets/ff52cf77-1029-4fe6-8f38-4ee55dd9f9e0" />


Send `POST /user/Login` with the credentials from registration.

```json
{
  "Email": "demo@example.com",
  "Password": "ExampleOnly_42!"
}
```

Registration returns the user. Login also returns a top-level `token`. Copy that value into Postman's **Authorization → Bearer Token** field for protected requests. The resulting HTTP header looks like this.

```http
Authorization: Bearer <token>
```

Each login issues a distinct JWT valid for seven days. Middleware checks its signature, expiration and presence in the user's saved token list. User responses omit the password hash and saved token list.

### 3. Read and update the profile
<img width="1917" height="1035" alt="Screenshot 2026-12-31 172158" src="https://github.com/user-attachments/assets/e02e77c9-5046-4b3a-9f95-abccf62d4f31" />


Send `GET /user/authLogin` to read the current user. Then send `PATCH /user/update` with a single field.

```json
{
  "Address": "Surat"
}
```

Repeat the GET request to confirm the new address. Both update methods accept only the five registration fields. Changing the password leaves existing sessions active.

### 4. Check session revocation

<img width="1917" height="1030" alt="Screenshot 2026-12-31 171312" src="https://github.com/user-attachments/assets/9da6033d-281a-46ad-a94e-fb17e899d16f" />


Log in twice and keep both tokens. Send `POST /user/logOut` with the first token. The first token should now receive HTTP 401 on the profile route while the second still works. Send `POST /user/logOutAll` with the second token and confirm it also receives 401 afterward.

To remove the test account, sign in again and send `DELETE /user/delete` with the new token. This permanently deletes the authenticated account.

### 5. Delete 

<img width="1917" height="1012" alt="Screenshot 2026-12-31 171419" src="https://github.com/user-attachments/assets/cddefd59-c7d1-4147-ab7a-fceefdb00615" />

### 6. Full Update 

<img width="1917" height="1035" alt="Screenshot 2026-12-31 172158" src="https://github.com/user-attachments/assets/1e79d3be-1ab9-4f4a-a45d-8c52409a9b23" />

### 7. Partial Update 

<img width="1917" height="1015" alt="Screenshot 2026-12-31 172424" src="https://github.com/user-attachments/assets/79a759ae-9440-4c5b-9b30-d2ebbd792d08" />

### 8. LOGOUT

<img width="1917" height="982" alt="Screenshot 2026-12-31 172556" src="https://github.com/user-attachments/assets/e5bcc3ee-8261-4acf-a98d-92e772170484" />


## Troubleshooting

| Status or symptom | What to check |
| --- | --- |
| Server never starts listening | Check the MongoDB connection string, database availability and console output. |
| 400 | Check for an empty update, unsupported keys or missing PUT fields. |
| 401 | Check login credentials or supply a valid, unexpired token from an active session. |
| 404 | Check the method and path. The response includes `availableRoutes`. |
| 500 | Check the returned `message`. The current controllers also report database validation and duplicate email errors as 500. |

For example, a protected request without a Bearer header returns HTTP 401.

```json
{
  "message": "auth header is required"
}
```

## Project structure

| File | Responsibility |
| --- | --- |
| `server.js` | Loads environment variables, configures Express, mounts routes and handles errors |
| `config/db.js` | Connects to MongoDB |
| `routes/userRoutes.js` | Maps HTTP methods and paths to middleware and controllers |
| `controller/userController.js` | Handles account operations and formats responses |
| `middleware/checkAuth.js` | Verifies the session and attaches the user and token to the request |
| `middleware/HttpError.js` | Carries an HTTP status code and error message |
| `model/UserModel.js` | Defines the schema, hashes passwords, checks credentials and issues tokens |
| `package.json` and `package-lock.json` | Define scripts, dependencies and locked versions |

## Testing and license

The Postman walkthrough above provides a manual test. The `npm test` script is a placeholder and exits with an error.

The package declares the ISC license.
