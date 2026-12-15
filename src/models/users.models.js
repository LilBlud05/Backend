import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Find all users
export const findUsers = async () => {
    const users = await prisma.user.findmany({
        select: {
            id: true,
            name: true,
            email: true
        }
    })

    return users;
}

// Find users by id
export const findUsersById = async (id) => {
    const user = await prisma.user.findUnique({
        where: {
            id: id
        }
    })

    return user;
}

// FInd users by email
export const findUsersByEmail = async (email) => {
    const user = await prisma.user.findUnique({
        where: {
            email: email
        }
    })

    return user;
}

// Create user
export const createUser = async (user) => {
    const newUser = await prisma.user.create({data: user})

    return newUser;
}

// Update user
export const updateUserById = async (id, user) => {
    const updateUser = await prisma.user.update({
        where: {
            id: id
        },
        data: user
    })

    return updateUser
}

// Delete user
export const deleteUserById = async (id) => {
    const deleteUser = await prisma.user.delete({
        where: {
            id: id
        }
    })

    return deleteUser;
}