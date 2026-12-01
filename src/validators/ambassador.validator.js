
import Joi from "joi";

// Create Ambassador validation
export const createAmbassadorSchema = Joi.object({
  name: Joi.string().trim().min(3).max(50).required(),

  collegeName: Joi.string().trim().min(3).max(100).required(),

  qualification: Joi.string().trim().required(),

  email: Joi.string().trim().email().lowercase().required(),

  phone: Joi.string()
    .trim()
    .pattern(/^\+?[0-9]{10,15}$/)
    .required(),
});



// Update Ambassador validation
export const updateAmbassadorSchema = Joi.object({
  name: Joi.string().trim().min(3).max(50).required(),

  collegeName: Joi.string().trim().min(3).max(100).required(),

  qualification: Joi.string().trim().required(),

  email: Joi.string().trim().email().lowercase().required(),

  phone: Joi.string()
    .trim()
    .pattern(/^\+?[0-9]{10,15}$/)
    .required(),
});




export const patchAmbassadorSchema = Joi.object({
  name: Joi.string().trim().min(3).max(50),
  collegeName: Joi.string().trim().min(3).max(100),
  qualification: Joi.string().trim(),
  email: Joi.string().trim().email().lowercase(),
  phone: Joi.string()
    .trim()
    .pattern(/^\+?[0-9]{10,15}$/),
}).min(1);


