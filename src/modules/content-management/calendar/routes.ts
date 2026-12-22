import { Router } from "express";
import { authorization } from "../../../middlewares/authorization.ts";
import { KEYS_PERMISSIONS } from "../../../contants/keys-permissions.ts";
import { cCreateCalendar, cUpdateCalendar, cDeleteCalendar, cGetCalendarOne, cGetCalendarAll } from "./controller.ts";

const rCalendar = Router()

rCalendar.post(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE), cCreateCalendar)
rCalendar.put(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE), cUpdateCalendar)
rCalendar.delete('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE), cDeleteCalendar)
rCalendar.get('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetCalendarOne)
rCalendar.get(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetCalendarAll)

export default rCalendar