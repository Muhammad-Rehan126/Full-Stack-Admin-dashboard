import express from "express";
import { getVacancies, createVacancy } from "../controllers/vacancyController.js";

const router = express.Router();

router.get("/", getVacancies);
router.post("/", createVacancy);

export default router;