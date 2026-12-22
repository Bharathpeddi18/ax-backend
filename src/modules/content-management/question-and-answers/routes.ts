import { Router } from "express";
import * as questionAndAnswersController from "./controller.ts";
import { authorization } from "../../../middlewares/authorization.ts";
import { KEYS_PERMISSIONS } from "../../../contants/keys-permissions.ts";

const rQuestionAndAnswers = Router()

rQuestionAndAnswers.post(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE), questionAndAnswersController.cCreateQuestionAndAnswers)
rQuestionAndAnswers.put(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE), questionAndAnswersController.cUpdateQuestionAndAnswers)
rQuestionAndAnswers.delete('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE), questionAndAnswersController.cDeleteQuestionAndAnswers)
rQuestionAndAnswers.get('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), questionAndAnswersController.cGetQuestionAndAnswersOne)
rQuestionAndAnswers.get(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), questionAndAnswersController.cGetQuestionAndAnswersAll)

export default rQuestionAndAnswers