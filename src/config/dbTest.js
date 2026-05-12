import sequelize from "./database.js";

const connectDB = async () => {
  try {
    await sequelize.authenticate();

    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed");

    console.error(error.message);

    process.exit(1);
  }
};

export default connectDB;
