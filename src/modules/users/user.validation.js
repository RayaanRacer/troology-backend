import Joi from "joi";

export const createUserSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),

  email: Joi.string().email().required(),

  password: Joi.string().min(6).required(),

  role: Joi.string().valid("Admin", "User").optional(),

  phone: Joi.string().allow("", null),

  designation: Joi.string().allow("", null),
});

export const updateUserSchema = Joi.object({
  name: Joi.string().min(3).max(50),

  phone: Joi.string().allow("", null),

  designation: Joi.string().allow("", null),

  role: Joi.string().valid("Admin", "User"),

  isActive: Joi.boolean(),
});

export const updateProfileValidation = Joi.object({
  name: Joi.string().min(3).max(50).optional(),

  email: Joi.string().email().optional(),

  phone: Joi.string().allow("").optional(),

  designation: Joi.string().allow("").optional(),

  avatar: Joi.string().allow("").optional(),
});
