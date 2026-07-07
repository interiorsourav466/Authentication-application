import User from "../model/userModel.js";
import bcrypt from "bcryptjs";

import { accessToken, refreshToken } from "../utils/generateToken.js";

// REGISTER

export const register = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      dob,
      gender,
      role,
      password,
      confirm_password,
    } = req.body;

    if (password !== confirm_password) {
      return res.status(400).json({
        success: false,
        message: "Password not match",
      });
    }

    const exist = await User.findOne({ email });

    if (exist) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const otp = Math.floor(100000 + Math.random() * 900000);

    const user = await User.create({
      first_name,
      last_name,
      email,
      dob,
      gender,
      role,
      password: hashPassword,
      otp,
    });

    res.status(201).json({
      success: true,

      message: "User registered OTP sent",

      data: {
        id: user._id,
        username: user.first_name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const verifyOTP = async (req, res) => {
  try {
    const { identifier, otp } = req.body;

    const user = await User.findOne({
      email: identifier,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    user.isVerified = true;
    user.otp = null;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Account verified",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    const user = await User.findOne({
      email: identifier,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Invalid email",
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({
        success: false,
        message: "Invalid Password",
      });
    }

    res.status(200).json({
      success: true,

      data: {
        access: accessToken(user._id),

        refresh: refreshToken(user._id),
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const profile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  res.status(200).json({
    success: true,

    data: user,
  });
};
