import { Router } from "express";
import { authorization } from "../../../middlewares/authorization.ts";
import { KEYS_PERMISSIONS } from "../../../contants/keys-permissions.ts";
import { cCreatePolicyMemoGuidelines, cUpdatePolicyMemoGuidelines, cDeletePolicyMemoGuidelines, cGetPolicyMemoGuidelinesOne, cGetPolicyMemoGuidelinesAll } from "./controller.ts";

const rPolicyMemosAndGuidelines = Router()

rPolicyMemosAndGuidelines.post(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE), cCreatePolicyMemoGuidelines)
rPolicyMemosAndGuidelines.put(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE), cUpdatePolicyMemoGuidelines)
rPolicyMemosAndGuidelines.delete('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE), cDeletePolicyMemoGuidelines)
rPolicyMemosAndGuidelines.get('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetPolicyMemoGuidelinesOne)
rPolicyMemosAndGuidelines.get(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetPolicyMemoGuidelinesAll)

export default rPolicyMemosAndGuidelines