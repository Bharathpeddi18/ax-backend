import "dotenv/config";
import app from "./app.ts";
import prisma from "./config/prisma.ts";

const PORT = Number(process.env.PORT ?? 5000);

async function startServer() {
  try {
    await prisma.$connect();

    app.listen(PORT, () => {
      console.log('PostgreSQL connected successfully')
      console.log(`AX Backend running on port ${PORT}`);
    });
    
  } catch (error) {
    console.error("Backend startup failed:", error);
    process.exit(1);
  }
}

startServer();
