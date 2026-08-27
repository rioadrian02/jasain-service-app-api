import { Router } from "express";
import categoryHandler from "./category-handler.js";
import { validateBody } from "../../middlewares/validation.js";
import { categoryPayloadSchema } from "./category-validator.js";

const router = Router();

router.get("", categoryHandler.getCategories);
router.post("", validateBody(categoryPayloadSchema), categoryHandler.postCategory);

export default router;