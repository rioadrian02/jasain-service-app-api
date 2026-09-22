import AuthenticationError from "../exceptions/AuthenticationError.js";
import AuthorizationError from "../exceptions/AuthorizationError.js";

function authorization(role) {
    return (req, res, next) => {
        try {
            if(!req.user) {
                throw new AuthenticationError("Unauthenticated!");
            }

            if(!role.includes(req.user.role)) {
                throw new AuthorizationError("Forbidden");
            }

            next();
        } catch(error) {
            next(error)
        }
    }
}

export default authorization;