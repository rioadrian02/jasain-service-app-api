import Joi from "joi";

const CategoryPayloadSchema = Joi.object({
    name: Joi.string().max(256).required(),
    description: Joi.string()
});

export { CategoryPayloadSchema }