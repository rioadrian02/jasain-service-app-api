import { Router } from "express";
import orderHandler from "./order-handler";
import { validateBody } from "../../middlewares/validation";
import { orderPostPayloadSchema } from "./order-validator";
import authentication from "../../middlewares/authentication";
import authorization from "../../middlewares/authorization";

const router = Router();

router.get('/me', authentication, authorization(['customer']), orderHandler.getMyOrders);
router.post('', authentication, authorization(['customer']), validateBody(orderPostPayloadSchema), orderHandler.postOrder);

export default router;