import { Router } from 'express';
import authenticationHandler from './authentication-handler.js';
import { validateBody } from '../../middlewares/validation.js';
import { loginPayloadSchema, refreshAccessTokenPayloadSchema } from './authentication-validator.js';

const router = Router();

router.post('', validateBody(loginPayloadSchema), authenticationHandler.login);
router.put('', validateBody(refreshAccessTokenPayloadSchema), authenticationHandler.refreshAccessToken);
router.delete('', validateBody(refreshAccessTokenPayloadSchema), authenticationHandler.logout);


export default router;

