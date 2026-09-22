import { Router } from 'express';
import authentication from '../../middlewares/authentication.js';
import serviceHandler from './service-handler.js';
import { validateBody } from '../../middlewares/validation.js';
import { servicePayloadSchema } from './service-validator.js';

const router = Router();

router.get('', authentication, serviceHandler.getServices);
router.get('/:serviceId', authentication, serviceHandler.getService);
router.post('', authentication, authorization(["admin"]), validateBody(servicePayloadSchema), serviceHandler.postServices);
router.put('/:serviceId', authentication, authorization(["admin"]), validateBody(servicePayloadSchema), serviceHandler.putService);
router.delete('/:serviceId', authentication, authorization(["admin"]), serviceHandler.deleteService);

export default router;