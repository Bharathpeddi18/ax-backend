import { Router } from "express";
import * as loginController from './controller.ts'

const routerAuth = Router()

routerAuth.post('/login', loginController.userLogin)
routerAuth.get('/logout', loginController.userLogOut)
routerAuth.get('/token-access', loginController.regenerateTokenAccess)

export default routerAuth