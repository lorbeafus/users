import { Router } from "express";
import { getSession, registerUser, loginUser } from "../controllers/sessions.controllers.js";

const router = Router();

router.get("/", getSession);
router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;
