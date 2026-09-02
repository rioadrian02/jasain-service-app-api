import Joi from "joi";

const userPostPayloadSchema = Joi.object({
    name: Joi.string().max(256).required(),
    email: Joi.string().max(256).required(),
    phone: Joi.string().max(256).required(),
    password: Joi.string().min(8).max(256).required(),
    address: Joi.string().max(500),
    isActive: Joi.boolean()
});

const userPutPayloadSchema = Joi.object({
    name: Joi.string().max(256),
    email: Joi.string().max(256),
    phone: Joi.string().max(256),
    password: Joi.string().min(8).max(256),
    role: Joi.string().valid("admin", "customer", "provider"),
    address: Joi.string().max(500),
    isActive: Joi.boolean()
});

export { userPostPayloadSchema, userPutPayloadSchema }