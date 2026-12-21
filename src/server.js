import express, { json } from "express";
import { config } from "dotenv";
import { logger } from "./middleware/logger.js";
import productRouter from './routes/products.routes.js'
import userRouter from './routes/users.routes.js'
import authRouter from './routes/auth.route.js'

// Load new variables
config();

// Create a server
const app = express();

// Middleware
app.use(express.json());
app.use(logger)

// Define a Port
const PORT = process.env.PORT;

if (!PORT) {
   console.error('PORT is not defined in the environment variables.')
   process.exit(1)
}



// Register Endpoints
app.get("/", (req, res) => {

   // send a response
   res.send("Hello World");
});

// Check for server health
app.get("/health", (req, res) => {

   // send a response
   res.send("I'm OK");
});

// Define the product router
app.use("/products", productRouter)

// Define the user router
app.use('/users', userRouter)

// Define the auth router
app.use('/auth', authRouter)

// Listen to incoming request on the specified port
app.listen(PORT, () => {
   console.log(`Server running on port ${PORT}`);
});
