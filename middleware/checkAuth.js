import UserModel from "../model/UserModel.js";
import HttpError from "./HttpError.js";
import jwt from "jsonwebtoken";

const auth = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new HttpError("auth header is required", 401));
    }

    const token = authHeader.replace("Bearer ", "").trim();

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const user = await UserModel.findOne({
      _id: decode._id,
      "tokens.token": token,
    });

    if (!user) {
      return next(new HttpError("unauthorized access", 401));
    }

    req.user = user;
    req.token = token;

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return next(new HttpError("token expired", 401));
    }

    if (error.name === "JsonWebTokenError") {
      return next(new HttpError("invalid token", 401));
    }

    next(new HttpError("authentication failed", 500));
  }
};

export default auth;