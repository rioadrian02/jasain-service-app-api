    import { Router } from "express";
    import categoryHandler from "./category-handler.js";

    const router = Router();

    router.get("/categories", categoryHandler.getCategories);
    router.get("/categories/:id", categoryHandler.getCategory);
    router.post("/categories", categoryHandler.postCategory);
    router.put("/categories", categoryHandler.putCategory);
    router.delete("/categories", categoryHandler.deleteCategory);

    export default router;