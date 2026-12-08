import { Router } from "express";
import * as controllerAI from "./controller.ts";

const routerAI = Router()

routerAI.post('/chat', controllerAI.controllerAI)

export default routerAI