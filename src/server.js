import express, { json } from "express";
import { config } from "dotenv";

// Load new variables
config();

// Create a server
const app = express();

// Middleware
app.use(express.json());

// Define a Port
const PORT = process.env.PORT;

if (!PORT) {
   console.error('PORT is not defined in the environment variables.')
   process.exit(1)
}

const PRODUCTS = [
   { id: 1, name: "MacBook Air", price: 300 },
   { id: 2, name: "MacBook Air", price: 300 },
   { id: 3, name: "MacBook Air", price: 300 },
];

// Register Endpoints
app.get("/", (req, res) => {
   console.log(`Got a request from ${req.path}`);

   // send a response
   res.send("Hello World");
});

// Check for server health
app.get("/health", (req, res) => {
   console.log(`Got a health check from ${req.path}`);

   // send a response
   res.send("I'm OK");
});

app.get("/products", (req, res) => {
   console.log(`Got a product check from ${req.path}`);

   res.json(PRODUCTS);
});

app.get("/products/:id", (res, req) => {
   console.log(`Got a product check from ${req.path}`);

   // extract id from request parameters
   const { id } = req.params;

   // Find a product that matches the request id
   const foundProduct = PRODUCTS.find((product) => product.id == id);

   // Send back the found product
   res.send(foundProduct);
});

app.post("/products", (req, res) => {
   // Get the product from req
   const product = req.body;

   const id = PRODUCTS.length + 1;
   product.id = id;

   // Add the product
   PRODUCTS.push(product);

   // Send back the created product
   res.send(product);
});

// Update a product
app.patch("/products/:id", (req, res) => {
   // Get the id from the request parameters
   const { id } = req.params;

   // Get the product from req.body
   const { name, price } = req.body;

   // Find a product that matches the request id
   const foundProduct = PRODUCTS.find((product) => product.id == id);

   // Update the product

   if (name) {
      foundProduct.name = name;
   }

   if (price) {
      foundProduct.price = price;
   }

   // Send back the found product
   res.send(foundProduct);
});

// Listen to incoming request on the specified port
app.listen(PORT, () => {
   console.log(`Server running on port ${PORT}`);
});
