import Joi from "joi";

const userPayloadSchema = Joi.object({
    name: Joi.string().max(256).required(),
    email: Joi.string().max(256).required(),
    phone: Joi.string().max(256).required(),
    password: Joi.string().min(8).max(256).required(),
    role: Joi.string().valid("admin", "customer", "provider").required(),
    address: Joi.string().max(500)
});

export { userPayloadSchema }