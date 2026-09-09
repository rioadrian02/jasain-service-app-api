import { Router } from "express";
import userHandler from "./user-handler.js";
import { validateBody } from "../../middlewares/validation.js";
import { userPostPayloadSchema, userPutPayloadSchema, userProviderPostPayloadSchema } from "./user-validator.js";
import authentication from "../../middlewares/authentication.js";

const router = Router();

router.get("", authentication, userHandler.getUsers);
router.get("/:id", authentication, userHandler.getUser);
router.post("/customer/register", validateBody(userPostPayloadSchema), userHandler.postCustomer);
router.post("/provider/register", validateBody(userProviderPostPayloadSchema), userHandler.postProvider);
router.put("/:id", authentication, validateBody(userPutPayloadSchema), userHandler.putUser);
router.delete("/:id", authentication, userHandler.deleteUser);

export default router;