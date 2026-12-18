import { Router } from "express";
import * as announcementController from "./controller.ts";
import { authorization } from "../../../middlewares/authorization.ts";
import { PERMISSION_LEVELS } from "../../../global.ts";

const rAnnouncement = Router()

rAnnouncement.post(`/`, authorization(PERMISSION_LEVELS.FULL_CONTROL), announcementController.cCreateAnnouncement)
rAnnouncement.put(`/:id`,  authorization(PERMISSION_LEVELS.FULL_CONTROL), announcementController.cUpdateAnnouncement)
rAnnouncement.delete('/:id',  authorization(PERMISSION_LEVELS.FULL_CONTROL), announcementController.cDeleteAnnouncement)
rAnnouncement.get('/:id',  authorization(PERMISSION_LEVELS.FULL_CONTROL), announcementController.cGetAnnouncement)
rAnnouncement.get(`/`,  authorization(PERMISSION_LEVELS.FULL_CONTROL), announcementController.cGetAnnouncementAll)
rAnnouncement.get('/file/:blobName',  authorization(PERMISSION_LEVELS.FULL_CONTROL), announcementController.cDownloadAnnouncementFile)
rAnnouncement.delete('/file/:blobName',  authorization(PERMISSION_LEVELS.FULL_CONTROL), announcementController.cDeleteAnnouncementFile)

export default rAnnouncement