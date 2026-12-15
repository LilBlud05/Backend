import bcrypt from "bcryptjs"
import { createUser, deleteUserById, findUsers, findUsersByEmail, findUsersById, updateUserById } from "../models/users.models.js"

// GET ALL USERS
export const getAllUsers = async (req, res) => {
    const users = await findUsers()

    res.send(users)
}

// GET ALL USERS BY ID
export const getUserById = async (req, res) => {

    const {id} = req.params

    const user = await findUsersById(id)

    res.send(user)
}

// GET ALL EMAIL BY ID
export const getUserByEmail = async (req, res) => {

    const {email} = req.params

    const user = await findUsersByEmail(email)

    res.send(user)
}

// GET NEW USER
export const getNewUser = async (req, res) => {
    const user = req.body

    const SALT = process.env.SALT
    user.password = await bcrypt.hash(user.password, Number(SALT))

    const newUser = await createUser(user)

    res.send(newUser)
}

// GET UPDATE USER
export const updateUser = async (req, res) => {

    const {id} = req.params

    const user = req.body

    const updatedUser = await updateUserById(id, user)

    res.send(updatedUser)
}

// GET DELETED USER
export const deleteUser = async (req, res) => {

    const {id} = req.params

    const deletedUser = await deleteUserById(id)

    res.send(deletedUser)
}