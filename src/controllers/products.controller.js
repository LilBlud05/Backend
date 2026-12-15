import { getProducts, createProduct, findProductById, updateProductById as updateProductByIdModel } from "../models/products.models.js";


const PRODUCTS = [
   { id: 1, name: "MacBook Air", price: 300 },
   { id: 2, name: "MacBook Air", price: 300 },
   { id: 3, name: "MacBook Air", price: 300 },
];

// Get all products
export const getAllProducts = async (req, res) => {
   // Get back the products
   const products = await getProducts();

   // Send back the products
   res.json(products);
};

// Get products by id
export const getProductById = async (req, res) => {
   
   // extract id from request parameters
   const { id } = req.params;

   // Find a product that matches the request id
   const foundProduct = await findProductById (Number(id))

   // Send back the found product
   res.send(foundProduct);
};

// Add a new product
export const addNewProduct = async(req, res) => {

   // Get the product from req
   const product = req.body;

   // Add the product
   const newProduct = await createProduct(product)

   // Send back the created product
   res.send(newProduct);
};

// Update a product by id
export const updateProductById = async (req, res) => {

   // Get the id from the request parameters
   const { id } = req.params;

   // Get the product from req.body
   const product = req.body;

   // Update the product
   const updatedProduct = await updateProductByIdModel(Number(id), product)

   // Send back the found product
   res.send(updatedProduct);
};
