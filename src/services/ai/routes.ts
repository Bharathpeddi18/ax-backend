import { Router } from "express";
import {cAI} from "./controller.ts";

const rAI = Router()

rAI.post('/chat', cAI)

export default rAI