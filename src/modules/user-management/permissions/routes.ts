import { Router } from "express";
import { cGetPermissionAll } from "./controller.ts";

const rPermissions = Router();

rPermissions.get('/', cGetPermissionAll);

export default rPermissions;
