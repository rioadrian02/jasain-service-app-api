import { Router } from "express";
import categoryHandler from "./category-handler.js";
import { validateBody } from "../../middlewares/validation.js";
import { categoryPayloadSchema } from "./category-validator.js";
import authentication from "../../middlewares/authentication.js";

const router = Router();

router.get("", authentication, categoryHandler.getCategories);
router.post("", authentication, validateBody(categoryPayloadSchema), categoryHandler.postCategory);
router.put("/:categoryId", authentication, validateBody(categoryPayloadSchema), categoryHandler.putCategory);

export default router;