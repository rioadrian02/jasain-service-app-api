import "dotenv/config";
import createServer from "./server/index.js";

const host = process.env.HOST;
const port = process.env.PORT;


const app = createServer();

const server = app.listen(port, host, () => {
    console.log(`Server running at http://${host}:${port}`);
});