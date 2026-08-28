import express from "express";
import cors from "cors";
import errorHandler from "../middlewares/error-handler.js";
import categories from "../modules/category/category-route.js";
import users from '../modules/users/user-route.js';
import authentications from "../modules/authentication/authentication-route.js";
import services from "../modules/services/service-route.js";

const createServer = () => {
    const app = express();

    app.use(express.json());
    app.use(cors({
        origin: "*"
    }))

    // route
    app.use("/categories", categories);
    app.use("/services", services);
    app.use("/users", users);
    app.use("/authentications", authentications);

    app.use(errorHandler);

    return app;
}

export default createServer;