import app from "./app";
import { connectDB } from "./config/database";
import { env } from "./config/env";

let server: any;

async function bootstrap() {
  try {
    await connectDB();

    server = app.listen(env.PORT, () => {
      console.log(`🚀 Server running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

bootstrap();

process.on("SIGTERM", () => {
  console.log("SIGTERM received");

  server?.close(() => {
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("SIGINT received");

  server?.close(() => {
    process.exit(0);
  });
});
