    import { Router } from "express";
    import userHandler from "./user-handler.js";
    import { validateBody } from "../../middlewares/validation.js";
    import { userPayloadSchema } from "./user-validator.js";

    const router = Router();

    router.get("", userHandler.getUser);
    router.get("/:id", userHandler.getUser);
    router.post("", validateBody(userPayloadSchema), userHandler.postUser);

    export default router;