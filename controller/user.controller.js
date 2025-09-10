// controllers/userController.js
import { User } from "../models/userSchema.js";
import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import { generateToken } from "../utils/jwtToken.js";

// ===================== Register =====================
export const register = catchAsyncErrors(async (req, res, next) => {
  const { firstName, lastName, email, phone, dob, gender, password, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) return next(new ErrorHandler("Email already registered!", 400));

  const user = await User.create({ firstName, lastName, email, phone, dob, gender, password, role });

  // ⚡ Génère le token et l’envoie en cookie + JSON
  generateToken(user, "User registered successfully", 201, res);
});

// ===================== Login =====================
export const login = catchAsyncErrors(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user) return next(new ErrorHandler("Invalid email or password", 400));

  const isMatch = await user.comparePassword(password);
  if (!isMatch) return next(new ErrorHandler("Invalid email or password", 400));

  generateToken(user, "Login successful", 200, res);
});

// ===================== Get Profile =====================
export const getProfile = catchAsyncErrors(async (req, res, next) => {
  if (!req.user) return next(new ErrorHandler("User is not authenticated!", 401));

  res.status(200).json({
    success: true,
    user: req.user,
  });
});

// ===================== Update Profile =====================
export const updateProfile = catchAsyncErrors(async (req, res, next) => {
  const { firstName, lastName, email, phone, dob, gender, password } = req.body;

  if (!req.user) return next(new ErrorHandler("User is not authenticated!", 401));

  if (firstName) req.user.firstName = firstName;
  if (lastName) req.user.lastName = lastName;
  if (email) req.user.email = email;
  if (phone) req.user.phone = phone;
  if (dob) req.user.dob = dob;
  if (gender) req.user.gender = gender;
  if (password) req.user.password = password; // hashé automatiquement

  await req.user.save();

  res.status(200).json({
    success: true,
    message: "Profil mis à jour avec succès",
    user: req.user,
  });
});

// ===================== Get All Users =====================
export const getAllUsers = catchAsyncErrors(async (req, res, next) => {
  const users = await User.find();
  res.status(200).json({ success: true, count: users.length, users });
});

// ===================== Delete User =====================
export const deleteUser = catchAsyncErrors(async (req, res, next) => {
  const userId = req.params.id;

  const user = await User.findById(userId);
  if (!user) return next(new ErrorHandler("User not found", 404));

  await user.deleteOne();

  res.status(200).json({ success: true, message: "User deleted successfully" });
});
