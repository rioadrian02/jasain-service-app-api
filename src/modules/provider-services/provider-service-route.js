import { Router } from 'express';
import authentication from '../../middlewares/authentication.js';
import providerServicesHandler from './provider-service-handler.js';
import { validateBody } from '../../middlewares/validation.js';
import { postProviderServicePayloadSchema } from './provider-service-validator.js';

const router = Router();

router.post('', authentication, validateBody (postProviderServicePayloadSchema),providerServicesHandler.postProviderService);

export default router;