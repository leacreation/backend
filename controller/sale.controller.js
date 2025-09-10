// controllers/saleController.js
import { Sale } from "../models/sale.js";
import { Product } from "../models/product.js";
import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";

// ➕ Créer une vente pour l'utilisateur connecté
export const createSale = catchAsyncErrors(async (req, res, next) => {
  const { productId, quantity } = req.body;

  // Vérifier le produit
  const product = await Product.findById(productId);
  if (!product) return next(new ErrorHandler("Product not found", 404));

  if (!req.user) return next(new ErrorHandler("User not authenticated", 401));

  const totalPrice = product.price * quantity;

  const sale = await Sale.create({
    product: product._id,
    quantity,
    totalPrice,
    buyerName: req.user.firstName + " " + req.user.lastName,
    buyerEmail: req.user.email,
  });

  res.status(201).json({
    success: true,
    message: "Sale recorded successfully",
    sale,
  });
});

// 📋 Récupérer toutes les ventes
export const getSales = catchAsyncErrors(async (req, res, next) => {
  const sales = await Sale.find().populate("product", "name price");
  res.status(200).json({ success: true, count: sales.length, sales });
});

// 🔍 Récupérer une vente par ID
export const getSaleById = catchAsyncErrors(async (req, res, next) => {
  const sale = await Sale.findById(req.params.id).populate("product", "name price");
  if (!sale) return next(new ErrorHandler("Sale not found", 404));

  res.status(200).json({ success: true, sale });
});

// ❌ Supprimer une vente
export const deleteSale = catchAsyncErrors(async (req, res, next) => {
  const sale = await Sale.findById(req.params.id);
  if (!sale) return next(new ErrorHandler("Sale not found", 404));

  await sale.deleteOne();
  res.status(200).json({ success: true, message: "Sale deleted successfully" });
});
