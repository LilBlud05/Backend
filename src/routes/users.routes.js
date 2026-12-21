import express from "express"
import { deleteUser, getAllUsers, getNewUser,  getUserByEmail,  getUserById, updateUser } from "../controllers/users.controller.js";
import { authenticated } from "../middleware/auth.middleware.js";

// Declare a router
const router = express.Router()

// Get all users
router.get("/", authenticated, getAllUsers)

// Get user by id
router.get("/:id", getUserById);

// Add a new user
router.post("/", authenticated, getNewUser);

// Update a user by id
router.patch("/:id", authenticated, updateUser);

// Delete user by id
router.delete("/:id", authenticated, deleteUser)



export default router;