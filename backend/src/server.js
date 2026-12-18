import "dotenv/config";
import { connectDB } from "./config/mongodb.js";
import app from "./app.js";

const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`Server running on ${HOST}:${PORT}`);
});

const connectWithRetry = async () => {
  try {
    await connectDB();
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    setTimeout(connectWithRetry, 10000);
  }
};

void connectWithRetry();
