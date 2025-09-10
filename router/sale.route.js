import express from "express";
import { createSale, getSales, getSaleById, deleteSale } from "../controller/sale.controller.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

// Créer une vente (utilisateur connecté)
router.post("/", isAuthenticated, createSale);

// Récupérer toutes les ventes
router.get("/", isAuthenticated, getSales);

// Récupérer une vente spécifique
router.get("/:id", isAuthenticated, getSaleById);

// Supprimer une vente
router.delete("/:id", isAuthenticated, deleteSale);

export default router;
