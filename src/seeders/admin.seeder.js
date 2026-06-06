import dotenv from "dotenv";
import User from "../models/User.model.js";
import connectDB from "../config/database.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    const admin = await User.findOne({
      email: process.env.ADMIN_EMAIL,
    });

    if (admin) {
      console.log("Admin already exists.");
      process.exit(0);
    }

    await User.create({
      name: "Super Admin",
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: "Admin",
      designation: "Administrator",
      isActive: true,
    });

    console.log("Admin created successfully.");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedAdmin();
