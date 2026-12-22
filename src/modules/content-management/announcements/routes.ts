import { Router } from "express";
import * as announcementsController from "./controller.ts";
import { authorization } from "../../../middlewares/authorization.ts";
import { KEYS_PERMISSIONS } from "../../../contants/keys-permissions.ts";

const rAnnouncements = Router()

rAnnouncements.post(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE), announcementsController.cCreateAnnouncements)
rAnnouncements.put(`/:id`,  authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE), announcementsController.cUpdateAnnouncements)
rAnnouncements.delete('/:id',  authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE), announcementsController.cDeleteAnnouncements)
rAnnouncements.get('/:id',  authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), announcementsController.cGetAnnouncementsOne)
rAnnouncements.get(`/`,  authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), announcementsController.cGetAnnouncementsAll)
rAnnouncements.get('/file/:blobName',  authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), announcementsController.cDownloadAnnouncementsFile)
rAnnouncements.delete('/file/:blobName',  authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), announcementsController.cDeleteAnnouncementsFile)

export default rAnnouncements
