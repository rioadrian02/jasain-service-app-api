import { Router } from 'express';
import authentication from '../../middlewares/authentication.js';
import serviceHandler from './service-handler.js';
import { validateBody } from '../../middlewares/validation.js';
import { servicePayloadSchema } from './service-validator.js';

const router = Router();

router.get('', authentication, serviceHandler.getServices);
router.get('/:serviceId', authentication, serviceHandler.getService);
router.post('', authentication, validateBody(servicePayloadSchema), serviceHandler.postServices);
router.put('/:serviceId', authentication, validateBody(servicePayloadSchema), serviceHandler.putService);
router.delete('/:serviceId', authentication, serviceHandler.deleteService);

export default router;