import { Router } from "express";
import { cCreateUser, cUpdateUser, cArchiveUser, cGetUser, cGetUserAll, cSearchUser } from "./controller.ts";

const rUser = Router()

rUser.post('/', cCreateUser)
rUser.get('/', cGetUserAll)

rUser.get('/search', cSearchUser)

rUser.put('/:id', cUpdateUser)
rUser.delete('/:id', cArchiveUser)
rUser.get('/:id', cGetUser)

export default rUser