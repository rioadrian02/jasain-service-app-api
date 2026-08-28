import { Router } from 'express';
import authentication from '../../middlewares/authentication.js';
import serviceHandler from './service-handler.js';
import { validateBody } from '../../middlewares/validation.js';
import { servicePayloadSchema } from './service-validator.js';

const router = Router();

router.get('/{:categoryId}', authentication, serviceHandler.getServices);
router.post('', authentication, validateBody(servicePayloadSchema), serviceHandler.postServices);

export default router;