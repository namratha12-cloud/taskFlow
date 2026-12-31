import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";

async function start() {
  try {
    await connectDatabase(process.env.MONGODB_URI);
    app.listen(process.env.PORT || 5000, () => console.log(`TaskFlow API running on port ${process.env.PORT || 5000}`));
  } catch (error) {
    console.error("Unable to start TaskFlow:", error.message);
    process.exit(1);
  }
}

start();
