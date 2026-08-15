import express from "express";
import cors from "cors";
import errorHandler from "../middlewares/error-handler.js";
import categories from "../modules/category/category-route.js";

const createServer = () => {
    const app = express();

    app.use(express.json());
    app.use(cors({
        origin: "*"
    }))

    // route
    app.use(categories);
    app.use(errorHandler);

    return app;
}

export default createServer;