import { Router } from "express";
import * as userController from "./controller.ts";

const routerUser = Router()

routerUser.post('/', userController.createUser)
routerUser.put('/:id', userController.updateUser)
routerUser.delete('/:id', userController.archiveUser)
routerUser.get('/:id', userController.getUser)
routerUser.get('/', userController.getAllUsers)

export default routerUser