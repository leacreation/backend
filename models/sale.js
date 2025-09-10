import mongoose from "mongoose";

const saleSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, "Quantity must be at least 1"],
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  buyerName: {
    type: String,
    required: true,
  },
  buyerEmail: {
    type: String,
    required: true,
  },
  saleDate: {
    type: Date,
    default: Date.now,
  },
});

export const Sale = mongoose.model("Sale", saleSchema);
