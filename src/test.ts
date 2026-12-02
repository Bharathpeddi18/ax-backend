import prisma from "./config/prisma.config.js";

async function main() {
    try {
        await prisma.$connect();

        console.log("Prisma connected successfully");

        const result = await prisma.students.findMany();

console.log(result);

    } catch (error) {
        console.error("Prisma error:", error);
    } finally {
        await prisma.$disconnect();
    }
}

main();