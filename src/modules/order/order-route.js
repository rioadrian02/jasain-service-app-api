import { Router } from "express";
import orderHandler from "./order-handler.js";
import { validateBody } from "../../middlewares/validation.js";
import { orderPostPayloadSchema } from "./order-validator.js";
import authentication from "../../middlewares/authentication.js";
import authorization from "../../middlewares/authorization.js";

const router = Router();

router.get('', authentication, authorization(['admin']), orderHandler.getOrders);

router.get('/me', authentication, authorization(['customer']), orderHandler.getMyOrders);

router.get('/provider', authentication, authorization(['provider']), orderHandler.getOrdersByProvider);

router.get('/:id', authentication, orderHandler.getOrder);

router.post('', authentication, authorization(['customer']), validateBody(orderPostPayloadSchema), orderHandler.postOrder);

export default router;