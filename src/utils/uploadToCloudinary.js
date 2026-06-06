import cloudinary from "../config/cloudinary.js";

export const uploadToCloudinary = async (
  filePath,
  folder = "project-management",
) => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: "auto",
    });

    return {
      public_id: result.public_id,
      url: result.secure_url,
      original_filename: result.original_filename,
      format: result.format,
      bytes: result.bytes,
    };
  } catch (error) {
    throw new Error(error.message);
  }
};
