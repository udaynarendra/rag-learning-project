import { Router } from "express";
import { askQuestion } from "../controllers/ask.controllers";
export const askRouter=Router();
askRouter.post('/ask',askQuestion);