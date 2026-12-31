# User Management API

A Node.js and Express backend for registering users, logging in, and managing the signed-in account. Mongoose stores users in MongoDB. The API hashes passwords with bcryptjs and issues JSON Web Tokens (JWTs) on login.

VIDEO :- https://drive.google.com/file/d/1LtZ5kKl4vmwBwtZJY21NcYssH-okGMW4/view?usp=sharing

<img width="1916" height="1017" alt="image" src="https://github.com/user-attachments/assets/a94de6dd-b2b8-4d91-bab7-3ae5cfb228aa" />

<img width="1917" height="993" alt="image" src="https://github.com/user-attachments/assets/a1041008-93f4-4358-9e27-41df20dbbaf9" />

<img width="1912" height="997" alt="image" src="https://github.com/user-attachments/assets/5e0c4b22-528a-4469-81ec-2419fca557f0" />

<img width="1912" height="997" alt="image" src="https://github.com/user-attachments/assets/583e33f6-70c9-4aff-a079-ad7f1ac5f8fd" />



## Run locally

Install Node.js with npm and start MongoDB locally, or use a MongoDB Atlas connection string. Run commands from the folder containing `server.js`.

1. Install dependencies with `npm ci`.
2. Create or check `.env` in the project root. For local development, use these settings and replace the secret placeholder with a private random value.

   ```dotenv
   PORT=5003
   MONGO_URI=mongodb://127.0.0.1:27017/practical_backend
   JWT_SECRET=replace_with_a_long_random_secret
   ```

3. Run `npm run dev` for automatic restarts with nodemon, or `npm start` to run with Node.js.
4. Wait for `Db connected` and the listening message. Open [http://localhost:5003/](http://localhost:5003/) to check the server.

Keep `.env` out of version control. Use test data because the public user list includes contact details.

## Routes

Paths are relative to `http://localhost:5003`. Adjust the port if you changed `PORT`.

| Method | Path | Bearer token | Action |
| --- | --- | --- | --- |
| GET | `/` | No | Check the server |
| POST | `/user/add` | No | Register a user |
| POST | `/user/Login` | No | Sign in and receive a token |
| GET | `/user/AllUser` | No | List users without passwords or tokens |
| GET | `/user/authLogin` | Yes | View the signed-in user |
| PATCH | `/user/update` | Yes | Change Name, Password, or both |
| GET | `/user/logOut` | Yes | Revoke the current token |
| DELETE | `/user/delete` | Yes | Permanently delete the signed-in account |

## Test with Postman

Select the HTTP method beside the URL. For POST and PATCH, choose **Body → raw → JSON** and match the field names exactly.

### 1. Register a test account

`POST http://localhost:5003/user/add`

```json
{
  "Name": "Test User",
  "Email": "test01@example.com",
  "Password": "DemoOnly-583!",
  "Address": "Ahmedabad",
  "Phone": 9876543210
}
```

All five fields are required. Use a unique email. A successful request returns `201 Created`.

### 2. Log in

`POST http://localhost:5003/user/Login`

```json
{
  "Email": "test01@example.com",
  "Password": "DemoOnly-583!"
}
```

Copy the `token` value from the successful response. Tokens expire after seven days.

### 3. Check your account

Open `GET http://localhost:5003/user/authLogin`. Under **Authorization → Bearer Token**, paste only the token value. Postman adds the Bearer prefix. Leave the body empty and send the request. Check that the returned email matches your test account.

Use the same authorization setting for update, logout, and delete.

### 4. Update your name

`PATCH http://localhost:5003/user/update`

```json
{
  "Name": "Updated User"
}
```

Send the account check again to confirm the change.

### 5. End the session or remove the test account

- To sign out, send `GET /user/logOut`. The old token should now return `401` on protected routes. Log in again for a new token.
- To remove the test account, verify the email with `GET /user/authLogin` first. Then send `DELETE /user/delete` with the same token and no body. **This permanently deletes the account identified by the token.**

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Server never starts listening | Check that MongoDB is reachable and that `MONGO_URI` is set. The server connects before listening. |
| 400 Bad Request | Check the JSON syntax, capitalization, and fields required by the route. |
| 401 Invalid authorization header | Select Bearer Token and paste the token without quotes or a second Bearer prefix. |
| 404 No route matches | Check both method and path. Registration uses POST /user/add and updates use PATCH /user/update. The router has no PUT route. |
| 500 saveError is not defined | The controller calls an undefined helper when registration or update fails. This can hide the original validation or database error. Check required fields and duplicate emails first. |

## Project files

- [server.js](server.js) starts Express and mounts the user routes.
- [config/db.js](config/db.js) connects to MongoDB.
- [routes/userRoutes.js](routes/userRoutes.js) maps methods and paths to handlers.
- [controller/userController.js](controller/userController.js) handles user requests.
- [model/UserModel.js](model/UserModel.js) defines fields, password hashing, and token creation.
- [middleware/checkAuth.js](middleware/checkAuth.js) verifies the token and loads the user.
- [middleware/HttpError.js](middleware/HttpError.js) defines HTTP errors.
