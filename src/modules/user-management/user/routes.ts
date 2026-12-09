import { Router } from "express";
import * as userController from "./controller.ts";

const rUser = Router()

rUser.post('/', userController.cCreateUser)
rUser.put('/:id', userController.cUpdateUser)
rUser.delete('/:id', userController.cArchiveUser)
rUser.get('/:id', userController.cGetUser)
rUser.get('/', userController.cGetUserAll)

export default rUser