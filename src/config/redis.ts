import { createClient } from "redis";
import { env } from "./env.js";

export const redisClient = createClient({
	url: env.RedisUrl,
});

redisClient.on("error", (error) => {
	console.error("[Redis] Client error", error);
});

export async function connectRedis(): Promise<void> {
	if (!redisClient.isOpen) {
		await redisClient.connect();
	}
}
