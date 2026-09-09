import Joi from "joi";

const userPostPayloadSchema = Joi.object({
    name: Joi.string().max(256).required(),
    email: Joi.string().max(256).required(),
    phone: Joi.string().max(256).required(),
    password: Joi.string().min(8).max(256).required(),
    role: Joi.string().valid("customer"),
    address: Joi.string().max(500),
});

const userProviderPostPayloadSchema = Joi.object({
    name: Joi.string().max(256).required(),
    email: Joi.string().max(256).required(),
    phone: Joi.string().max(256).required(),
    password: Joi.string().min(8).max(256).required(),
    address: Joi.string().max(500),
    businessName: Joi.string().max(256).required(),
    description: Joi.string().max(1000),
    services: Joi.array()
        .items(
            Joi.object({
                serviceId: Joi.string().required(),
                price: Joi.number().precision(2).max(99999999.99).required(),
            })
        )
        .min(1)
        .required(),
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

export { userPostPayloadSchema, userPutPayloadSchema, userProviderPostPayloadSchema }