import { Router } from "express";
import * as announcementController from "./controller.ts";
import { authorization } from "../../../middlewares/authorization.ts";
import { PERMISSIONS } from "../../../contants/permissions.ts";

const rAnnouncement = Router()

rAnnouncement.post(`/`, authorization(PERMISSIONS.ANNOUNCEMENT_CREATE), announcementController.cCreateAnnouncement)
rAnnouncement.put(`/:id`,  authorization(PERMISSIONS.ANNOUNCEMENT_UPDATE), announcementController.cUpdateAnnouncement)
rAnnouncement.delete('/:id',  authorization(PERMISSIONS.ANNOUNCEMENT_DELETE), announcementController.cDeleteAnnouncement)
rAnnouncement.get('/:id',  authorization(PERMISSIONS.ANNOUNCEMENT_READ), announcementController.cGetAnnouncement)
rAnnouncement.get(`/`,  authorization(PERMISSIONS.ANNOUNCEMENT_READ), announcementController.cGetAnnouncementAll)
rAnnouncement.get('/file/:blobName',  authorization(PERMISSIONS.ANNOUNCEMENT_READ), announcementController.cDownloadAnnouncementFile)
rAnnouncement.delete('/file/:blobName',  authorization(PERMISSIONS.ANNOUNCEMENT_READ), announcementController.cDeleteAnnouncementFile)

export default rAnnouncement