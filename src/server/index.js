import express from "express";
import errorHandler from "../middlewares/error-handler";
import cors from "cors";

const createServer = () => {
    const app = express();

    app.use(express.json());
    app.use(cors({
        origin: "*"
    }))

    // route

    app.use(errorHandler);

    return app;
}

export default createServer;