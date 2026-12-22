import { Router } from "express";
import { authorization } from "../../../middlewares/authorization.ts";
import { KEYS_PERMISSIONS } from "../../../contants/keys-permissions.ts";
import { cCreatePOC, cUpdatePOC, cDeletePOC, cGetPOCOne, cGetPOCAll } from "./controller.ts";

const rPOC = Router();

rPOC.post(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE), cCreatePOC);
rPOC.put(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE), cUpdatePOC);
rPOC.delete(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE), cDeletePOC);
rPOC.get(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetPOCOne);
rPOC.get(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetPOCAll);

export default rPOC;