import { Router } from "express";
import routerAnnouncement from "./announcements/routes.ts";

const routerContentManagement = Router()

routerContentManagement.use('/announcements', routerAnnouncement);

export default routerContentManagement