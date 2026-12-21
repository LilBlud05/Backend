import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { createUser, findUsersByEmail } from "../models/users.models.js";


// SIGN IN A USER
export const signIn = async (req, res) => {
    const user = req.body

    if (!user.email || !user.password) {
        res.status(400).send('Email and Password are required')
        return
    }

    const foundUser = await findUsersByEmail(user.email)

    if (!foundUser) {
        res.status(404).send('User not found')
        return
    }

    const isMatch = await bcrypt.compare(user.password, foundUser.password)

    if (!isMatch) {
        res.status(401).send('Invalid Password')
        return
    }

    const JWT_SECRET = process.env.JWT_SECRET

    const token = jwt.sign({userId: foundUser.id}, JWT_SECRET, {expiresIn: "1h"})

    res.status(200).json({token, userId: foundUser.id, name: foundUser.name, email: foundUser.email})

};

// SIGN UP A USER
export const signUp = async (req, res) => {
   const user = req.body;

   if (!user.name || !user.email || !user.password) {
      res.status(400).send("All fields are required!");
      return
   }

   const SALT = process.env.SALT;
   user.password = await bcrypt.hash(user.password, Number(SALT));

   const newUser = await createUser(user);

   res.status(201).send(newUser);
};
