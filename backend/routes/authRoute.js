import express from "express";

import {
  register,
  login,
  verifyOTP,
  profile,
} from "../controller/userController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);

router.post("/verify-otp", verifyOTP);

router.post("/login", login);

router.get("/profile", protect, profile);

export default router;
