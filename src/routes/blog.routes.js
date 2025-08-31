import { Router } from "express";
import { generateBlogPostCtrl } from "../controller/blog.controller.js";
const router = Router();

router.post("/generate", generateBlogPostCtrl);

export default router;
