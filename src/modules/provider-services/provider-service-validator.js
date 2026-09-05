import Joi from "joi";

const postProviderServicePayloadSchema = Joi.object({
    providerId: Joi.string().max(256).required(),
    serviceId: Joi.string().max(256).required(),
    price: Joi.number().precision(2).max(99999999.99).required(),
});

export { postProviderServicePayloadSchema }