import Joi from "joi";

const categoryPayloadSchema = Joi.object({
    name: Joi.string().max(256).required(),
    description: Joi.string(),
    pricingType: Joi.string().valid('fixed', 'quote_based').required(),
    fulfillmentType: Joi.string().valid('on_site', 'pickup_delivery').required(),
    commissionRate: Joi.number().precision(2).max(999.99).required(),
    isActive: Joi.boolean()
});

export { categoryPayloadSchema }