import Joi from "joi";

const orderPostPayloadSchema = Joi.object({
    providerId: Joi.string().required(),
    serviceId: Joi.string().required(),
    orderType: Joi.string.valid('instant', 'scheduled').required(),
    scheduleAt: Joi.date().iso().greater('now').when('orderType', {
        is: 'scheduled',
        then: Joi.required(),
        otherwise: Joi.forbidden()
    }),
    address: Joi.string().max(256).required(),
    latitude: Joi.number().min(-90).max(90).required(),
    longitude: Joi.number().min(-180).max(180).required(),
    quantity: Joi.number().positive().required(),
    notes: Joi.string().max(500),
});

export { orderPostPayloadSchema }