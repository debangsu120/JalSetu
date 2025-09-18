import { Router } from "express";
import { getGroundwater } from "../controllers/dataController.js";

const router = Router();

router.get("/groundwater", getGroundwater);

export default router;


