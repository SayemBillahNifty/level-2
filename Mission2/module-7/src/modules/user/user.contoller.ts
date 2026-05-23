import type { Request, Response } from "express";
import { pool } from "../../db/index.js";
import { userService } from "./user.service.js";


const createUser = async (req: Request, res: Response) => {
    // console.log(req.body)
    // const { name, password, email, age } = req.body;

    try {

        const result = await userService.createUserIntoDB(req.body)

        // console.log(result)

        res.status(201).json({
            message: "User Created Successfuly",
            data: result.rows[0],
        })
    } catch (error: any) {
        res.status(500).json({
            message: error.message,
            error: error,
        })
    }
}

const getAllUsers = async (req: Request, res: Response) => {
    try {
        console.log('From Contoller:', req.user)
        const result = await userService.getAllUsersFromDB()
        res.status(200).json({
            success: true,
            message: "All users fetched",
            data: result.rows
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: error
        })
    }
}

const getSingleUser = async (req: Request, res: Response) => {
    const { id } = req.params
    try {
        const result = await userService.getSingleUserFromDB(id as string)

        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "user not found",
                data: {}
            })
        }
        res.status(200).json({
            success: true,
            message: "User retrived succesfully",
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: error
        })
    }



}

const updateUser = async (req: Request, res: Response) => {
    const { id } = req.params
    const { name, password, is_active, age } = req.body
    try {
        const result = await userService.updateUserFromDB(req.body, id as string)

        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "user not found",
                data: {}
            })
        }

        res.status(200).json({
            success: true,
            message: "User Updated succesfully",
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: error
        })
    }
}

const deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params
    try {
        const result = await userService.deleteUserFromDB(id as string)

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "user not found",
                data: {}
            })
        }

        res.status(200).json({
            success: true,
            message: "User Deleted succesfully",
            data: {}
        })
    } catch (error: any) {
        res.status(404).json({
            success: false,
            message: error.message,
            error: error
        })
    }
}
export const userController = { createUser, getAllUsers, getSingleUser, updateUser, deleteUser }