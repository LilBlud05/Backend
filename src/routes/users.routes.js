import express from "express"
import { deleteUser, getAllUsers, getNewUser,  getUserByEmail,  getUserById, updateUser } from "../controllers/users.controller.js";

// Declare a router
const router = express.Router()

// Get all users
router.get("/", getAllUsers)

// Get user by id
router.get("/:id", getUserById);

// Add a new user
router.post("/", getNewUser);

// Update a user by id
router.patch("/:id", updateUser);

// Delete user by id
router.delete("/:id", deleteUser)



export default router;