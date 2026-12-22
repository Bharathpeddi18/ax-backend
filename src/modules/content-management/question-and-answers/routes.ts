import { Router } from "express";
import { authorization } from "../../../middlewares/authorization.ts";
import { KEYS_PERMISSIONS } from "../../../contants/keys-permissions.ts";
import { cCreateQuestionAndAnswers, cUpdateQuestionAndAnswers, cDeleteQuestionAndAnswers, cGetQuestionAndAnswersOne, cGetQuestionAndAnswersAll } from "./controller.ts";

const rQuestionAndAnswers = Router()

rQuestionAndAnswers.post(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE), cCreateQuestionAndAnswers)
rQuestionAndAnswers.put(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE), cUpdateQuestionAndAnswers)
rQuestionAndAnswers.delete('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE), cDeleteQuestionAndAnswers)
rQuestionAndAnswers.get('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetQuestionAndAnswersOne)
rQuestionAndAnswers.get(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetQuestionAndAnswersAll)

export default rQuestionAndAnswers