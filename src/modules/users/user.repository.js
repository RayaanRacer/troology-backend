import User from "../../models/User.model.js";

export const createUser = (data) => {
  return User.create(data);
};

export const findByEmail = (email) => {
  return User.findOne({ email }).select("+password");
};

export const findById = (id) => {
  return User.findById(id);
};

export const updateUser = (id, data) => {
  return User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

export const getUsers = (filter, skip, limit) => {
  return User.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 });
};

export const countUsers = (filter) => {
  return User.countDocuments(filter);
};

export const updateById = async (id, data) => {
  return await User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).select("-password");
};
