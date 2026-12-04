import { Router } from "express";
import * as loginController from './controller.ts'

const routerAuth = Router()

routerAuth.post('/login', loginController.loginUser)

export default routerAuth