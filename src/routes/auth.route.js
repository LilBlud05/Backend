import express from "express";
import { signIn, signUp } from "../controllers/auth.controller.js";

// Declare a router
const router = express.Router()

// Sign in route
router.post('/signin', signIn)

// Sign up route
router.post('/signup', signUp)




export default router;