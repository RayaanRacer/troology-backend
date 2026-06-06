import { uploadToCloudinary } from "../../utils/uploadToCloudinary.js";
import * as service from "./project.service.js";
import * as fs from "fs";
import { createProjectSchema } from "./project.validation.js";

export const uploadFiles = async (req, res, next) => {
  try {
    const attachments = [];

    for (const file of req.files) {
      const uploaded = await uploadToCloudinary(file.path, "projects");

      attachments.push(uploaded);

      fs.unlinkSync(file.path);
    }

    return res.status(200).json({
      success: true,
      data: attachments,
    });
  } catch (error) {
    next(error);
  }
};

export const createProject = async (req, res, next) => {
  try {
    const { error, value } = createProjectSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        })),
      });
    }

    const project = await service.createProject(req.body, req.user._id);

    res.status(201).json({
      success: true,
      data: project,
    });
  } catch (err) {
    next(err);
  }
};

export const updateProject = async (req, res, next) => {
  try {
    const project = await service.updateProject(req.params.id, req.body);

    res.json({
      success: true,
      data: project,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteProject = async (req, res, next) => {
  try {
    await service.deleteProject(req.params.id);

    res.json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

export const getProjectById = async (req, res, next) => {
  try {
    const project = await service.getProjectById(req.params.id);

    res.json({
      success: true,
      data: project,
    });
  } catch (err) {
    next(err);
  }
};

export const getProjectList = async (req, res, next) => {
  try {
    const data = await service.getProjectList(
      Number(req.query.page || 1),
      Number(req.query.limit || 10),
      req.query.search || "",
      req,
    );

    res.json({
      success: true,
      ...data,
    });
  } catch (err) {
    next(err);
  }
};

export const updateStatus = async (req, res, next) => {
  try {
    const project = await service.updateProjectStatus(
      req.params.id,
      req.user._id,
      req.body,
    );

    res.json({
      success: true,
      data: project,
    });
  } catch (err) {
    next(err);
  }
};
