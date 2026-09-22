import { userAdminPutPayloadSchema, userSelfPutPayloadSchema } from "../modules/users/user-validator"

const pickUserUpdateSchema = (req, res, next) => {
    req.validationSchema = req.user.role === 'admin' ? userAdminPutPayloadSchema : userSelfPutPayloadSchema;
    next();
}

export default pickUserUpdateSchema;