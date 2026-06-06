import User from "../../models/User.model.js";

export const findByEmail = (email) => {
  return User.findOne({ email }).select("+password");
};

export const findById = (id) => {
  return User.findById(id).select("+password");
};

export const updatePassword = (user) => {
  return user.save();
};
