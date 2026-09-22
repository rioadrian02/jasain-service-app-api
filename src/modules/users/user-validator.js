import Joi from "joi";

const userSelfPostPayloadSchema = Joi.object({
    name: Joi.string().max(256).required(),
    email: Joi.string().max(256).required(),
    phone: Joi.string().max(256).required(),
    password: Joi.string().min(8).max(256).required(),
    address: Joi.string().max(500),
});

const userProviderPostPayloadSchema = Joi.object({
    name: Joi.string().max(256).required(),
    email: Joi.string().max(256).required(),
    phone: Joi.string().max(256).required(),
    password: Joi.string().min(8).max(256).required(),
    role: Joi.string().valid("provider"),
    address: Joi.string().max(500)
});

const userSelfPutPayloadSchema = Joi.object({
    name: Joi.string().max(256),
    email: Joi.string().max(256),
    phone: Joi.string().max(256),
    password: Joi.string().min(8).max(256),
    address: Joi.string().max(500),
});

const userAdminPutPayloadSchema = Joi.object({
    name: Joi.string().max(256),
    email: Joi.string().max(256),
    phone: Joi.string().max(256),
    password: Joi.string().min(8).max(256),
    role: Joi.string().valid("admin", "customer", "provider"),
    address: Joi.string().max(500),
    isActive: Joi.boolean()
});

export {
    userAdminPutPayloadSchema,
    userProviderPostPayloadSchema,
    userSelfPostPayloadSchema,
    userSelfPutPayloadSchema
}
