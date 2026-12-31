import express from "express";
import dotenv from "dotenv";

import userRoutes from "./routes/userRoutes.js";

dotenv.config({ path: "./.env" });


import connectDB from "./config/db.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "hello from bachha's Backend Final Practical Exam server",
  });
});

app.use("/user", userRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "No route matches " + req.method + " " + req.path,
    availableRoutes: userRoutes.stack.flatMap(({ route }) =>
      route ? Object.keys(route.methods).map(method => method.toUpperCase() + " /user" + route.path) : []
    ),
  });
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res
    .status(error.statusCode || 500)
    .json({ message: error.message || "internal server error" });
});

const port = process.env.PORT || 5003;

async function serverStart() {
  try {
    const connect = await connectDB();

    if (!connect) {
      return console.log("failed to connect db");
    }

    app.listen(port, (err) => {
      if (err) {
        return console.log(err.message);
      }

      console.log(`server listening on port ${port}`);
    });
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
}

serverStart();
