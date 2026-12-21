import express from "express"
import { getAllProducts, getProductById, addNewProduct, updateProductById } from "../controllers/products.controller.js";
import { authenticated } from "../middleware/auth.middleware.js";

// Declare a router
const router = express.Router()

// Get all products
router.get("/", authenticated, getAllProducts);

// Get products by id
router.get("/:id", getProductById );

// Add a new product
router.post("/", authenticated, addNewProduct);

// Update a product by id
router.patch("/:id", authenticated, updateProductById);

export default router;