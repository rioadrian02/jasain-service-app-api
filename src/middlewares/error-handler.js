import ClientError from "../exceptions/ClientError.js";
import response from "../utils/response.js";

const errorHandler = (err, req, res, next) => {
    if(err instanceof ClientError) {
        return response(res, err.statusCode, err.message, undefined);
    }

    if(err.isJoi) {
        const messages = err.details.map(d => d.message).join(', ');
        return response(res, 400, messages, undefined);
    }

    const status = err.statusCode || err.status || 500;
    const message = "Internal Server Error";

    console.error('Unhandled Error: ', err);
    return response(res, status, message, undefined);
}

export default errorHandler;