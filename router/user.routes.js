import express from "express";
import { register, login, getAllUsers, deleteUser,getProfile,updateProfile } from "../controller/user.controller.js";
import {isAuthenticated} from "../middlewares/auth.js";
const router = express.Router();

// @route   POST /api/users/register
router.post("/register", register);

// @route   POST /api/users/login
router.post("/login", login);

// @route   GET /api/users
router.get("/", getAllUsers);

// @route   DELETE /api/users/:id
router.delete("/:id", deleteUser);

router.get("/profile",isAuthenticated,  getProfile);
router.put("/profile",isAuthenticated,  updateProfile);
export default router;
