import { Router } from "express";
import * as announcementController from "./controller.ts";

const rAnnouncement = Router()

rAnnouncement.post(`/`, announcementController.cCreateAnnouncement)
rAnnouncement.put(`/:id`, announcementController.cUpdateAnnouncement)
rAnnouncement.delete('/:id', announcementController.cDeleteAnnouncement)
rAnnouncement.get('/:id', announcementController.cGetAnnouncement)
rAnnouncement.get(`/`, announcementController.cGetAnnouncementAll)

export default rAnnouncement