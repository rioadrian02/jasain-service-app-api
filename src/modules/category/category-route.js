import { Router } from "express";
import categoryHandler from "./category-handler.js";
import { validateBody } from "../../middlewares/validation.js";
import { categoryPayloadSchema } from "./category-validator.js";
import authentication from "../../middlewares/authentication.js";
import authorization from "../../middlewares/authorization.js";

const router = Router();

router.get("", authentication, categoryHandler.getCategories);
router.get("/:categoryId", authentication, categoryHandler.getCategory);
router.get("/:categoryId/services", authentication, categoryHandler.getServicesByCategory);
router.post("", authentication, authorization(["admin"]), validateBody(categoryPayloadSchema), categoryHandler.postCategory);
router.put("/:categoryId", authentication, authorization(["admin"]), validateBody(categoryPayloadSchema), categoryHandler.putCategory);
router.delete("/:categoryId", authentication, authorization(["admin"]), categoryHandler.deleteCategory);


export default router;