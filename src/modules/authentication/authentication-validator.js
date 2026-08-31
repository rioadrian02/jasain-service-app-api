import Joi from "joi";

const loginPayloadSchema = Joi.object({
    email: Joi.string().max(256).required(),
    password: Joi.string().min(8).max(256).required(),
});

const refreshAccessTokenPayloadSchema = Joi.object({
    refreshToken: Joi.string().required(),
});

export { loginPayloadSchema, refreshAccessTokenPayloadSchema }