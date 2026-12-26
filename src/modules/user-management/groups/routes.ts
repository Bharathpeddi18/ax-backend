import { Router } from "express";
import { cGetGroupAll } from "./controller.ts";

const rGroups = Router();

rGroups.get('/', cGetGroupAll);

export default rGroups;
