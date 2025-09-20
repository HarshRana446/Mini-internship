import express from "express";
import { createInternship, getInternships, applyInternship } from "../controllers/internship.controller.js";
import { auth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", getInternships);
router.post("/", auth, createInternship);
router.post("/:internshipId/apply", auth, applyInternship);

export default router;
