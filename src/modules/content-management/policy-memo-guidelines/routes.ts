import { Router } from "express";
import { authorization } from "../../../middlewares/authorization.ts";
import { KEYS_PERMISSIONS } from "../../../contants/keys-permissions.ts";
import { cCreatePolicyMemoGuidelines, cUpdatePolicyMemoGuidelines, cDeletePolicyMemoGuidelines, cGetPolicyMemoGuidelinesOne, cGetPolicyMemoGuidelinesAll } from "./controller.ts";

const rPolicyMemoGuidelines = Router()

rPolicyMemoGuidelines.post(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE), cCreatePolicyMemoGuidelines)
rPolicyMemoGuidelines.put(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE), cUpdatePolicyMemoGuidelines)
rPolicyMemoGuidelines.delete('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE), cDeletePolicyMemoGuidelines)
rPolicyMemoGuidelines.get('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetPolicyMemoGuidelinesOne)
rPolicyMemoGuidelines.get(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetPolicyMemoGuidelinesAll)

export default rPolicyMemoGuidelines