    import { Router } from "express";
    import userHandler from "./user-handler.js";

    const router = Router();

    router.get("/user", userHandler.getUser);
    router.get("/user/:id", userHandler.getUser);
    router.post("/user", userHandler.postUser);
    router.put("/user", userHandler.putUser);
    router.delete("/user", userHandler.deleteUser);

    export default router;