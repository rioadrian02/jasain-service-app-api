    import { Router } from "express";
    import userHandler from "./user-handler.js";
    import { validateBody } from "../../middlewares/validation.js";
    import { userPayloadSchema } from "./user-validator.js";

    const router = Router();

    router.get("/user", userHandler.getUser);
    router.get("/user/:id", userHandler.getUser);
    router.post("/user", validateBody(userPayloadSchema), userHandler.postUser);
    router.put("/user", userHandler.putUser);
    router.delete("/user", userHandler.deleteUser);

    export default router;