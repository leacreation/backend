// controllers/productController.js
import { Product } from "../models/product.js";
import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import cloudinary from "../utils/cloudinary.js";

// ➕ Ajouter un produit avec image
export const createProduct = catchAsyncErrors(async (req, res, next) => {
  let imageData = {};

  if (req.files && req.files.image) {
    const file = req.files.image;
    const uploadResult = await cloudinary.uploader.upload(file.tempFilePath, {
      folder: "products",
    });

    imageData = {
      public_id: uploadResult.public_id,
      url: uploadResult.secure_url,
    };
  }

  const product = await Product.create({
    ...req.body,
    image: imageData,
  });

  res
    .status(201)
    .json({ success: true, message: "Product created successfully", product });
});

// 📋 Récupérer tous les produits
export const getProducts = catchAsyncErrors(async (req, res, next) => {
  const products = await Product.find();
  res
    .status(200)
    .json({ success: true, count: products.length, products });
});

// 🔍 Récupérer un produit par ID
export const getProductById = catchAsyncErrors(async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return next(new ErrorHandler("Product not found", 404));
  }
  res.status(200).json({ success: true, product });
});

// ✏️ Mettre à jour un produit + remplacer image
export const updateProduct = catchAsyncErrors(async (req, res, next) => {
  let product = await Product.findById(req.params.id);
  if (!product) {
    return next(new ErrorHandler("Product not found", 404));
  }

  // Supprimer ancienne image si nouvelle envoyée
  if (req.files && req.files.image) {
    if (product.image && product.image.public_id) {
      await cloudinary.uploader.destroy(product.image.public_id);
    }

    const file = req.files.image;
    const uploadResult = await cloudinary.uploader.upload(file.tempFilePath, {
      folder: "products",
    });

    req.body.image = {
      public_id: uploadResult.public_id,
      url: uploadResult.secure_url,
    };
  }

  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res
    .status(200)
    .json({ success: true, message: "Product updated successfully", product });
});

// ❌ Supprimer un produit + supprimer image Cloudinary
export const deleteProduct = catchAsyncErrors(async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return next(new ErrorHandler("Product not found", 404));
  }

  if (product.image && product.image.public_id) {
    await cloudinary.uploader.destroy(product.image.public_id);
  }

  await product.deleteOne();
  res.status(200).json({ success: true, message: "Product deleted successfully" });
});

// 📊 Compter les produits (pour stats)
export const countProducts = catchAsyncErrors(async (req, res, next) => {
  const count = await Product.countDocuments();
  res.status(200).json({ success: true, count });
});
