
import UserModel from "../model/UserModel.js";
import HttpError from "../middleware/HttpError.js";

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
      message: "new User added",
      user,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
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
    next(new HttpError(error.message, 401));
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
    next(new HttpError(error.message, 500));
  }
};

const logout = async (req, res, next) => {
  try {
    const user = req.user;

    user.tokens = user.tokens.filter((t) => t.token !== req.token);

    await user.save();

    res.status(200).json({
      success: true,
      message: "user logout successfully",
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const getAllUser = async (req, res, next) => {
  try {
    const users = await UserModel.find({}).select("-Password -tokens");

    if (users.length === 0) {
      return next(new HttpError("User data not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "All user data",
      Total: users.length,
      users,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = req.user;

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: "user delete successfully",
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const updateUser = async (req, res, next) => {
  try {
    const user = req.user;

    const updates = Object.keys(req.body);

    const allowedFiled = ["Name", "Password"];

    const isValidUpdate = updates.every((field) => {
      return allowedFiled.includes(field);
    });

    if (!isValidUpdate || updates.length === 0) {
      return next(
        new HttpError("only allowed field can be updated", 400),
      );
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
    next(new HttpError(error.message, 500));
  }
};

export default {
  add,
  getAllUser,
  login,
  authLogin,
  logout,
 
  deleteUser,
  updateUser,
};