import { createClient } from "redis";
import { exactOptional } from "zod";

const redisClient = createClient({
    url: process.env.REDIS_URL,
    disableOfflineQueue: true,
    socket: {
        connectTimeout: 5000,
        reconnectStrategy: (retries) => {
            return Math.min(retries * 100, 3000)
        }
    }
})

redisClient.on("ready", () => {
    console.log("Redis connected successfully");
});

redisClient.on("error", (error) => {
    console.log("Redis error: ", error.message)
})

export const connectRedis = async () => {
    if (!redisClient.isOpen) {
        await redisClient.connect();
    }
}

export default redisClient
