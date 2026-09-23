import { Router } from "express";
import authentication from "../../middlewares/authentication.js";
import authorization from "../../middlewares/authorization.js";
import { validateBody } from "../../middlewares/validation.js";
import { providerPostPayloadSchema } from "./provider-validator.js";
import providerServiceHandler from "../provider-services/provider-service-handler.js";

const router = Router();

router.post('', authentication, authorization(["provider"]), validateBody(providerPostPayloadSchema), providerServiceHandler.postProviderService);

export default router;