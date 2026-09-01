import { Router } from "express";
import categoryHandler from "./category-handler.js";
import { validateBody } from "../../middlewares/validation.js";
import { categoryPayloadSchema } from "./category-validator.js";
import authentication from "../../middlewares/authentication.js";

const router = Router();

router.get("", authentication, categoryHandler.getCategories);
router.get("/:categoryId", authentication, categoryHandler.getCategory);
router.get("/:categoryId/services", authentication, categoryHandler.getServicesByCategory);
router.post("", authentication, validateBody(categoryPayloadSchema), categoryHandler.postCategory);
router.put("/:categoryId", authentication, validateBody(categoryPayloadSchema), categoryHandler.putCategory);
router.delete("/:categoryId", authentication, categoryHandler.deleteCategory);


export default router;