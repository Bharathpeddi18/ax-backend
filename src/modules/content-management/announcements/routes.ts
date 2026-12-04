import { Router } from "express";
import * as announcementController from "./controller.ts";

const routerAnnouncement = Router()

routerAnnouncement.post(`/`, announcementController.createAnnouncement)
routerAnnouncement.put(`/:id`, announcementController.updateAnnouncement)
routerAnnouncement.delete('/:id', announcementController.deleteAnnouncement)
routerAnnouncement.get('/', announcementController.getAllAnnouncements)
routerAnnouncement.get(`/:id`, announcementController.getAnnouncement)

export default routerAnnouncement