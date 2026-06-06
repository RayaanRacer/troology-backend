import * as repository from "./user.repository.js";
import { userResponse } from "./user.dto.js";

export const createUser = async (payload) => {
  const exists = await repository.findByEmail(payload.email);

  if (exists) {
    throw new Error("Email already exists");
  }

  const user = await repository.createUser(payload);

  return userResponse(user);
};

export const updateUser = async (id, payload) => {
  const user = await repository.updateUser(id, payload);

  if (!user) {
    throw new Error("User not found");
  }

  return userResponse(user);
};

export const getUserById = async (id) => {
  const user = await repository.findById(id);

  if (!user) {
    throw new Error("User not found");
  }

  return userResponse(user);
};

export const getUsers = async (page = 1, limit = 10, search = "") => {
  const skip = (page - 1) * limit;

  const filter = search
    ? {
        $or: [
          {
            name: {
              $regex: search,
              $options: "i",
            },
          },
          {
            email: {
              $regex: search,
              $options: "i",
            },
          },
        ],
      }
    : {};

  const users = await repository.getUsers(filter, skip, limit);

  const total = await repository.countUsers(filter);

  return {
    users: users.map(userResponse),
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    },
  };
};

export const updateProfile = async (userId, body) => {
  const user = await repository.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  if (body.email && body.email !== user.email) {
    const emailExists = await repository.findByEmail(body.email);

    if (emailExists) {
      throw new Error("Email already exists");
    }
  }

  const updatedUser = await repository.updateById(userId, {
    ...(body.name && { name: body.name }),
    ...(body.email && { email: body.email }),
    ...(body.phone !== undefined && { phone: body.phone }),
    ...(body.designation !== undefined && {
      designation: body.designation,
    }),
    ...(body.avatar !== undefined && {
      avatar: body.avatar,
    }),
  });

  return updatedUser;
};
