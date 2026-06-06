import { updateProfileDto } from "./user.dto.js";
import * as service from "./user.service.js";
import {
  createUserSchema,
  updateProfileValidation,
  updateUserSchema,
} from "./user.validation.js";

export const createUser = async (req, res, next) => {
  try {
    const { error } = createUserSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const user = await service.createUser(req.body);

    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { error } = updateUserSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const user = await service.updateUser(req.params.id, req.body);

    res.json({
      success: true,
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await service.getUserById(req.params.id);

    res.json({
      success: true,
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

export const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const data = await service.getUsers(Number(page), Number(limit), search);

    res.json({
      success: true,
      ...data,
    });
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (req, res) => {
  const { error } = updateProfileValidation.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message,
    });
  }

  const payload = updateProfileDto(req.body);

  const user = await service.updateProfile(req.user._id, payload);

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: user,
  });
};
