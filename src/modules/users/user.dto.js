export const userResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  phone: user.phone,
  designation: user.designation,
  avatar: user.avatar,
  isActive: user.isActive,
  createdAt: user.createdAt,
});

export const updateProfileDto = (body) => {
  return {
    name: body.name,
    email: body.email?.toLowerCase(),
    phone: body.phone,
    designation: body.designation,
    avatar: body.avatar,
  };
};
