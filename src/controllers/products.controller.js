const PRODUCTS = [
   { id: 1, name: "MacBook Air", price: 300 },
   { id: 2, name: "MacBook Air", price: 300 },
   { id: 3, name: "MacBook Air", price: 300 },
];


// Get all products
export const getAllProducts = (req, res) => {
    // Get back the products
   res.json(PRODUCTS);
}

// Get products by id
export const getProductById = (req, res) => {
   // extract id from request parameters
   const { id } = req.params;

   // Find a product that matches the request id
   const foundProduct = PRODUCTS.find((product) => product.id == id);

   // Send back the found product
   res.send(foundProduct);
}

// Add a new product
export const addNewProduct =  (req, res) => {
   // Get the product from req
   const product = req.body;

   const id = PRODUCTS.length + 1;
   product.id = id;

   // Add the product
   PRODUCTS.push(product);

   // Send back the created product
   res.send(product);
}

// Update a product by id
export const updateProductById = (req, res) => {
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
}