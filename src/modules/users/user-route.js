import { Router } from "express";
import userHandler from "./user-handler.js";
import { validateBody } from "../../middlewares/validation.js";
import { userSelfPostPayloadSchema, userProviderPostPayloadSchema } from "./user-validator.js";
import authentication from "../../middlewares/authentication.js";
import pickUserUpdateSchema from "../../middlewares/pickUserUpdateSchema.js";

const router = Router();

router.get("", authentication, userHandler.getUsers);
router.get("/:id", authentication, userHandler.getUser);
router.post("/customer/register", validateBody(userSelfPostPayloadSchema), userHandler.postCustomer);
router.post("/provider/register", validateBody(userProviderPostPayloadSchema), userHandler.postProvider);
router.put("/:id", authentication, pickUserUpdateSchema, (req, res, next) => validateBody(req.validationSchema) (req, res, next), userHandler.putUser);
router.delete("/:id", authentication, userHandler.deleteUser);

export default router;