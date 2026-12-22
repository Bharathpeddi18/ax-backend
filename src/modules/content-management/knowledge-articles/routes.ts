import { Router } from "express";
import { authorization } from "../../../middlewares/authorization.ts";
import { KEYS_PERMISSIONS } from "../../../contants/keys-permissions.ts";
import { cCreateKnowledgeArticles, cUpdateKnowledgeArticles, cDeleteKnowledgeArticles, cGetKnowledgeArticlesOne, cGetKnowledgeArticlesAll } from "./controller.ts";

const rKnowledgeArticles = Router()

rKnowledgeArticles.post(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE), cCreateKnowledgeArticles)
rKnowledgeArticles.put(`/:id`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE), cUpdateKnowledgeArticles)
rKnowledgeArticles.delete('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE), cDeleteKnowledgeArticles)
rKnowledgeArticles.get('/:id', authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetKnowledgeArticlesOne)
rKnowledgeArticles.get(`/`, authorization(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.READ), cGetKnowledgeArticlesAll)

export default rKnowledgeArticles