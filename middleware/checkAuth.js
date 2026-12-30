import jwt from "jsonwebtoken";
import HttpError from "./HttpError.js";
import modelUser from "../model/UserModel.js";

const auth = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new HttpError("Invalid authorization header", 401));
    }

    const token = authHeader.substring(7).trim();

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const user = await modelUser.findOne({
      _id: decode._id,
      "tokens.token": token,
    });

    if (!user) {
      return next(new HttpError("User or token not found", 401));
    }

    req.user = user;
    req.token = token;

    next();
  } catch (error) {
    console.log("AUTH ERROR:", error.message);
    next(new HttpError(error.message, 401));
  }
};

export default auth;