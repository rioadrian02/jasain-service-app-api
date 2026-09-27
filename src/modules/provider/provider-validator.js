import Joi from "joi";

const providerPostPayloadSchema =Joi.object({
    businessName: Joi.string().max(256).required(),
    description: Joi.string(),
    address: Joi.string().max(500).required(),
    latitude: Joi.number().min(-90).max(90).required(),
    longitude: Joi.number().min(-180).max(180).required(),
    serviceRadiusKm: Joi.number().required(),
    operatingHoursStart: Joi.string().regex(/^(0[1-9]|1[0-2]):[0-5]\d\s?(AM|PM|am|pm)$/).messages({
      'string.pattern.base': 'Time Format Must Be hh:mm AM/PM (contoh: 02:30 PM)'
    }),
    operatingHoursEnd: Joi.string().regex(/^(0[1-9]|1[0-2]):[0-5]\d\s?(AM|PM|am|pm)$/).messages({
      'string.pattern.base': 'Time Format Must Be hh:mm AM/PM (contoh: 02:30 PM)'
    }),
});

const providerPatchPayloadSchema = Joi.object({
  businessName: Joi.string().max(256),
  description: Joi.string(),
  address: Joi.string().max(500),
  latitude: Joi.number().min(-90).max(90),
  longitude: Joi.number().min(-180).max(180),
  serviceRadiusKm: Joi.number(),
  operatingHoursStart: Joi.string().regex(/^(0[1-9]|1[0-2]):[0-5]\d\s?(AM|PM|am|pm)$/).messages({
    'string.pattern.base': 'Time Format Must Be hh:mm AM/PM (contoh: 02:30 PM)'
  }),
  operatingHoursEnd: Joi.string().regex(/^(0[1-9]|1[0-2]):[0-5]\d\s?(AM|PM|am|pm)$/).messages({
    'string.pattern.base': 'Time Format Must Be hh:mm AM/PM (contoh: 02:30 PM)'
  }),
  isOpen: Joi.boolean()
});

const providerNearbyQuerySchema = Joi.object({
  serviceId: Joi.string().required(),
  latitude: Joi.number().min(-90).max(90).required(),
  longitude: Joi.number().min(-180).max(180).required(),
});

export {
    providerPostPayloadSchema,
    providerPatchPayloadSchema,
    providerNearbyQuerySchema
}