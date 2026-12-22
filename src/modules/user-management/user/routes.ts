import { Router } from "express";
import { cCreateUser, cUpdateUser, cArchiveUser, cGetUser, cGetUserAll } from "./controller.ts";

const rUser = Router()

rUser.post('/', cCreateUser)
rUser.put('/:id', cUpdateUser)
rUser.delete('/:id', cArchiveUser)
rUser.get('/:id', cGetUser)
rUser.get('/', cGetUserAll)

export default rUser