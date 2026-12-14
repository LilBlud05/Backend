import express from "express"
import { getAllProducts, getProductById, addNewProduct, updateProductById } from "../controllers/products.controller.js";


// Declare a router
const router = express.Router()

// Get all products
router.get("/", getAllProducts);

// Get products by id
router.get("/:id", getProductById );

// Add a new product
router.post("/", addNewProduct);

// Update a product by id
router.patch("/:id", updateProductById);

export default router;