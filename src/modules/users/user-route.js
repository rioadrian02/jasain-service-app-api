import { Router } from "express";
import userHandler from "./user-handler.js";
import { validateBody } from "../../middlewares/validation.js";
import { userPayloadSchema } from "./user-validator.js";
import authentication from "../../middlewares/authentication.js";

const router = Router();

router.get("", authentication, userHandler.getUser);
router.get("/:id", authentication, userHandler.getUser);
router.post("", validateBody(userPayloadSchema), userHandler.postUser);

export default router;