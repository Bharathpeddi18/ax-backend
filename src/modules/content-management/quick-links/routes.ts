import { Router } from "express";
import { authorization } from "../../../middlewares/authorization.ts";
import { KEYS_PERMISSIONS } from "../../../contants/keys-permissions.ts";
import { cCreateQuickLinks, cUpdateQuickLinks, cDeleteQuickLinks, cGetQuickLinksOne, cGetQuickLinksAll } from "./controller.ts";

const rQuickLinks = Router()

rQuickLinks.post(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE), cCreateQuickLinks)
rQuickLinks.put(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE), cUpdateQuickLinks)
rQuickLinks.delete('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE), cDeleteQuickLinks)
rQuickLinks.get('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetQuickLinksOne)
rQuickLinks.get(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetQuickLinksAll)

export default rQuickLinks