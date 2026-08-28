import { Router } from 'express';
import authentication from '../../middlewares/authentication.js';
import serviceHandler from './service-handler.js';

const router = Router();

router.get('/{:categoryId}', authentication, serviceHandler.getServices);

export default router;