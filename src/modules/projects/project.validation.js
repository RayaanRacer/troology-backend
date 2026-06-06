import Joi from "joi";

export const createProjectSchema = Joi.object({
  title: Joi.string().trim().min(3).max(150).required(),

  description: Joi.string().trim().required(),

  startDate: Joi.date().required(),

  endDate: Joi.date().greater(Joi.ref("startDate")).required(),

  status: Joi.string()
    .valid("Pending", "In-Progress", "Completed")
    .default("Pending"),

  assignedUsers: Joi.array()
    .items(
      Joi.object({
        user: Joi.string().hex().length(24).required(),

        adminRemark: Joi.string().allow("").default(""),

        status: Joi.string()
          .valid("Pending", "In-Progress", "Completed")
          .default("Pending"),

        progress: Joi.number().min(0).max(100).default(0),

        userRemark: Joi.string().allow("").default(""),
      }),
    )
    .min(1)
    .required(),

  attachments: Joi.array()
    .items(
      Joi.object({
        url: Joi.string().uri().required(),

        publicId: Joi.string().required(),

        fileName: Joi.string().allow("").optional(),
      }),
    )
    .max(3)
    .default([]),
});

export const updateProjectStatusSchema = Joi.object({
  status: Joi.string().valid("Pending", "In-Progress", "Completed").required(),

  userRemark: Joi.string().allow("", null),

  progress: Joi.number().min(0).max(100),
});
