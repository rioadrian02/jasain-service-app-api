import { Router } from "express";
import authentication from "../../middlewares/authentication.js";
import authorization from "../../middlewares/authorization.js";
import { validateBody } from "../../middlewares/validation.js";
import { providerPostPayloadSchema } from "./provider-validator.js";
import providerHandler from "./provider-handler.js";

const router = Router();

router.post('', authentication, authorization(["provider"]), validateBody(providerPostPayloadSchema), providerHandler.postProvider);
router.get('/me', authentication, authorization(["provider"]), providerHandler.getMe);
router.get('/:id', authentication, providerHandler.getById);
router.patch('/me', authentication, authorization(["provider"]), providerHandler.updateMe);

export default router;