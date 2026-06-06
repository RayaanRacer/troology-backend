import jwt from "jsonwebtoken";
import * as repository from "./auth.repository.js";
import { authResponse } from "./auth.dto.js";

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );
};

export const login = async (payload) => {
  const user = await repository.findByEmail(payload.email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await user.comparePassword(payload.password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  if (!user.isActive) {
    throw new Error("Your account is disabled");
  }

  user.lastLogin = new Date();

  await user.save();

  return {
    token: generateToken(user),
    user: authResponse(user),
  };
};

export const getProfile = async (id) => {
  const user = await repository.findById(id);

  return authResponse(user);
};

export const changePassword = async (userId, oldPassword, newPassword) => {
  const user = await repository.findById(userId);

  const match = await user.comparePassword(oldPassword);

  if (!match) {
    throw new Error("Old password is incorrect");
  }

  user.password = newPassword;

  await repository.updatePassword(user);

  return true;
};
