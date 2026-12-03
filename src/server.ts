import "dotenv/config";
import app from "./app.ts";
import prisma from "./config/prisma.ts";

const PORT = Number(process.env.PORT ?? 5000);

async function startServer() {
  try {

    await prisma.$connect();
    console.log('PostgreSQL connected successfully')

    const dbData = await prisma.$queryRaw`SELECT current_database() current_schema()`;
    console.log(`Database details: ${dbData}`)

    app.listen(PORT, () => {
      console.log(`AX Backend running on port ${PORT}`);
    });
    
  } catch (error) {
    console.error("Backend startup failed:", error);
    process.exit(1);
  }
}

startServer();
