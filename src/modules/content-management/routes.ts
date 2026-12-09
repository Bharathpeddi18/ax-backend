import { Router } from "express";
import rAnnouncement from "./announcements/routes.ts";

const rContentManagement = Router()

rContentManagement.use('/announcements', rAnnouncement);

export default rContentManagement