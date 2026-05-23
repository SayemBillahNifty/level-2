import auth from "../../middleware/auth.js";
import { USER_ROLE } from "../../types/index.js";
import { userController } from "./user.contoller.js";
import { Router } from "express";


const router = Router()




router.post('/', userController.createUser)
router.get('/', auth(USER_ROLE.admin, USER_ROLE.agent), userController.getAllUsers)
router.get('/:id', userController.getSingleUser)
router.put('/:id', userController.updateUser)
router.delete('/:id', userController.deleteUser)

export const userRoute = router;