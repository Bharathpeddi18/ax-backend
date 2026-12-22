import { Router } from "express";
import rAnnouncement from "./announcements/routes.ts";
import { API_KEYS } from "../../contants/keys-api.ts";
import rKnowledgeArticles from "./knowledge-articles/routes.ts";
import rQuestionAndAnswers from "./question-and-answers/routes.ts";
import rQuickLinks from "./quick-links/routes.ts";
import rPOC from "./points-of-contact/routes.ts";

const rContentManagement = Router()

rContentManagement.use(`/${API_KEYS.CONTENT_MANAGEMENT.ANNOUNCEMENTS.TITLE}`, rAnnouncement);
rContentManagement.use(`/${API_KEYS.CONTENT_MANAGEMENT.KNOWLEDGE_ARTICLES.TITLE}`, rKnowledgeArticles);
rContentManagement.use(`/${API_KEYS.CONTENT_MANAGEMENT.QUESTION_AND_ANSWERS.TITLE}`, rQuestionAndAnswers);
rContentManagement.use(`/${API_KEYS.CONTENT_MANAGEMENT.QUICK_LINKS.TITLE}`, rQuickLinks);
rContentManagement.use(`/${API_KEYS.CONTENT_MANAGEMENT.POINTS_OF_CONTACT.TITLE}`, rPOC);

export default rContentManagement