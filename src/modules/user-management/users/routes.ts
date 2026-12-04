import { Router } from "express";
import * as userController from "./controller.ts";

const router = Router()

router.post('/', userController.createUser)
router.put('/:id', userController.updateUser)
router.delete('/:id', userController.archiveUser)
router.get('/:id', userController.getUser)
router.get('/', userController.getAllUsers)

export default router