import HttpError from "../middleware/HttpError.js";
import UserModel from "../model/UserModel.js";

const add = async (req, res, next) => {
  try {
    const { Name, Email, Password, Address, Phone } = req.body;

    const newUser = new UserModel({
      Name,
      Email,
      Password,
      Address,
      Phone,
    });

    await newUser.save();

    const user = newUser.toObject();

    delete user.Password;
    delete user.tokens;

    res.status(201).json({
      success: true,
      message: "user added successfully",
      user,
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const login = async (req, res, next) => {
  try {
    const { Email, Password } = req.body;

    const user = await UserModel.findByCredential(Email, Password);

    if (!user) {
      return next(new HttpError("unable to login", 401));
    }

    const token = await user.generateAuthToken();

    const userData = user.toObject();

    delete userData.Password;
    delete userData.tokens;

    res.status(200).json({
      success: true,
      message: "user logged in successfully",
      user: userData,
      token,
    });
  } catch (error) {
    return next(new HttpError(error.message, error.statusCode || 500));
  }
};

const authLogin = async (req, res, next) => {
  try {
    const user = req.user.toObject();

    delete user.Password;
    delete user.tokens;

    res.status(200).json({
      success: true,
      message: "auth login successfully",
      user,
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = req.user;

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: "user deleted successfully",
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const update = async (req, res, next) => {
  try {
    const user = req.user;

    const updates = Object.keys(req.body);

    const allowedField = [
      "Name",
      "Email",
      "Password",
      "Address",
      "Phone",
    ];

    const isValidUpdates = updates.every((field) =>
      allowedField.includes(field),
    );

    if (!isValidUpdates || updates.length === 0) {
      return next(
        new HttpError("only allowed field can be update", 400),
      );
    }

    if (req.method === "PUT" && updates.length !== allowedField.length) {
      return next(new HttpError("all fields are required", 400));
    }

    updates.forEach((update) => {
      user[update] = req.body[update];
    });

    await user.save();

    const userData = user.toObject();

    delete userData.Password;
    delete userData.tokens;

    res.status(200).json({
      success: true,
      message: "user data updated successfully",
      user: userData,
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const logout = async (req, res, next) => {
  try {
    req.user.tokens = req.user.tokens.filter(
      (t) => t.token !== req.token,
    );

    await req.user.save();

    res.status(200).json({
      success: true,
      message: "user log out successfully",
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const logoutAll = async (req, res, next) => {
  try {
    req.user.tokens = [];

    await req.user.save();

    res.status(200).json({
      success: true,
      message: "user log out All successfully",
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

export default {
  add,
  login,
  authLogin,
  deleteUser,
  update,
  logout,
  logoutAll,
};