import { Router } from "express";
import * as quickLinksController from "./controller.ts";
import { authorization } from "../../../middlewares/authorization.ts";
import { KEYS_PERMISSIONS } from "../../../contants/keys-permissions.ts";

const rQuickLinks = Router()

rQuickLinks.post(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE), quickLinksController.cCreateQuickLinks)
rQuickLinks.put(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE), quickLinksController.cUpdateQuickLinks)
rQuickLinks.delete('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE), quickLinksController.cDeleteQuickLinks)
rQuickLinks.get('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), quickLinksController.cGetQuickLinksOne)
rQuickLinks.get(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), quickLinksController.cGetQuickLinksAll)

export default rQuickLinks