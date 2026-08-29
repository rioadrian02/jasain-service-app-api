import Joi from "joi";

const servicePayloadSchema = Joi.object({
    categoryId: Joi.string().max(256),
    name: Joi.string().max(256).required(),
    description: Joi.string(),
    price: Joi.number().precision(2).max(99999999.99).required(),
    isActive: Joi.boolean()
});

export { servicePayloadSchema }