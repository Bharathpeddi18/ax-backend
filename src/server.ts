import "dotenv/config";
import app from "./app.ts";
import prisma from "./config/prisma.ts";
import { connectRedis } from "./config/redis.ts";
import { connectBlobStorage } from "./config/azure-blob.ts";

const PORT = Number(process.env.PORT ?? 5000);

async function startServer() {
  try {

    await prisma.$connect();
    console.log('PostgreSQL connected successfully')

    const dbData = await prisma.$queryRaw`
        SELECT
            current_database() AS database_name,
            current_schema() AS schema_name,
            current_user AS username,
            NOW() AS server_time;
    `
    console.log(`Database details:`)
    console.log(dbData)

    connectRedis().catch((error) => {
      console.error("Redis connection failed:", error.message);
    });

    connectBlobStorage().catch(() => {
      console.error("Blob Storage connection failed");
    });

    app.listen(PORT, () => {
      console.log(`AX Backend running on port ${PORT}`);
    });
    
  } catch (error) {
    console.error("Backend startup failed:", error);
    process.exit(1);
  }
}

startServer();
