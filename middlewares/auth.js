// middlewares/isAuthenticated.js
import jwt from "jsonwebtoken";
import { User } from "../models/userSchema.js";
import ErrorHandler from "./errorMiddleware.js";

export const isAuthenticated = async (req, res, next) => {
  try {
    let token;

    // ⚡ On récupère le token dans les cookies
    if (req.cookies && (req.cookies.clientToken || req.cookies.adminToken || req.cookies.userToken)) {
      token = req.cookies.clientToken || req.cookies.adminToken || req.cookies.userToken;
    }

    if (!token) {
      return next(new ErrorHandler("User is not authenticated!", 401));
    }

    // ⚡ Vérification du token
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // ⚡ Récupération de l'utilisateur depuis la DB
    const user = await User.findById(decoded.id);
    if (!user) {
      return next(new ErrorHandler("User not found!", 404));
    }

    req.user = user; // <-- Rempli req.user pour les routes protégées
    next();
  } catch (error) {
    return next(new ErrorHandler("Invalid or expired token!", 401));
  }
};
