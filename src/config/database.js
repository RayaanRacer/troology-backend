import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI, {
      autoIndex: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log(
      ` MongoDB Connected : ${connection.connection.host}/${connection.connection.name}`,
    );

    mongoose.connection.on("disconnected", () => {
      console.log(" MongoDB disconnected");
    });

    mongoose.connection.on("reconnected", () => {
      console.log(" MongoDB reconnected");
    });

    mongoose.connection.on("error", (err) => {
      console.error("MongoDB Error:", err.message);
    });
  } catch (error) {
    console.error(" Database Connection Failed");
    console.error(error.message);

    process.exit(1);
  }
};

export default connectDB;
