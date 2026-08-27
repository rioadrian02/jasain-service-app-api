    import { Router } from "express";
    import categoryHandler from "./category-handler.js";

    const router = Router();

    router.get("/categories", categoryHandler.getCategories);

    export default router;