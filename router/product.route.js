// routes/productRoutes.js
import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controller/product.controller.js";
import {isAuthenticated} from "../middlewares/auth.js";

const router = express.Router();

// Routes accessibles uniquement aux admins
router.post("/", isAuthenticated, createProduct);
router.put("/:id", isAuthenticated, updateProduct);
router.delete("/:id", isAuthenticated, deleteProduct);

// Routes publiques
router.get("/", getProducts);
router.get("/:id", getProductById);

export default router;
