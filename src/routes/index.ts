import { Router } from "express";
import * as pingController from "../controllers/ping.js";

export const mainRoutes = Router();

mainRoutes.get("/ping", pingController.ping);
