import { Router } from "express";
import * as knowledgeArticlesController from "./controller.ts";
import { authorization } from "../../../middlewares/authorization.ts";
import { KEYS_PERMISSIONS } from "../../../contants/keys-permissions.ts";

const rKnowledgeArticles = Router()

rKnowledgeArticles.post(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE), knowledgeArticlesController.cCreateKnowledgeArticles)
rKnowledgeArticles.put(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE), knowledgeArticlesController.cUpdateKnowledgeArticles)
rKnowledgeArticles.delete('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE), knowledgeArticlesController.cDeleteKnowledgeArticles)
rKnowledgeArticles.get('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), knowledgeArticlesController.cGetKnowledgeArticlesOne)
rKnowledgeArticles.get(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), knowledgeArticlesController.cGetKnowledgeArticlesAll)

export default rKnowledgeArticles