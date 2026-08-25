    import { Router } from "express";
    import userHandler from "./user-handler.js";
    import { validateBody } from "../../middlewares/validation.js";
    import { userPayloadSchema } from "./user-validator.js";

    const router = Router();

    router.get("/users", userHandler.getUser);
    router.get("/users/:id", userHandler.getUser);
    router.post("/users", validateBody(userPayloadSchema), userHandler.postUser);
    router.put("/users", userHandler.putUser);
    router.delete("/users", userHandler.deleteUser);

    export default router;