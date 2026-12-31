import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import HttpError from "../middleware/HttpError.js";

const userSchema = new mongoose.Schema(
  {
    Name: {
      type: String,
      required: true,
      trim: true,
    },

    Email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },

    Password: {
      type: String,
      required: true,
      validate: (value) => {
        if (value.toLowerCase() === "password") {
          throw new Error("password can not set as a password");
        }
      },
    },

    Address: {
      type: String,
      required: true,
    },

    Phone: {
      type: Number,
      required: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    tokens: [
      {
        token: {
          type: String,
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", async function () {
  const user = this;

  if (user.isModified("Password")) {
    user.Password = await bcrypt.hash(user.Password, 10);
  }
});

userSchema.statics.findByCredential = async function (
  Email,
  Password
) {
  const user = await this.findOne({ Email });

  if (!user) {
    throw new HttpError("unable to login", 401);
  }

  const isMatched = await bcrypt.compare(
    Password,
    user.Password
  );

  if (!isMatched) {
    throw new HttpError("unable to login", 401);
  }

  return user;
};

userSchema.methods.generateAuthToken = async function () {
  const user = this;

  const token = jwt.sign(
    {
      _id: user._id.toString(),
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
      jwtid: new mongoose.Types.ObjectId().toString(),
    },
  );

  if (!token) {
    throw new HttpError("failed to generate auth token", 500);
  }

  user.tokens = user.tokens.concat({ token });

  await user.save();

  return token;
};

const UserModel = mongoose.model("user", userSchema);

export default UserModel;