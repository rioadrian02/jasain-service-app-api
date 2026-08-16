import Joi from "joi";

const categoryPayloadSchema = Joi.object({
    name: Joi.string().max(256).required(),
    description: Joi.string()
});

export { categoryPayloadSchema }