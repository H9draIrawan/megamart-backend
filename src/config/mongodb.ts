import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectMongoDB(): Promise<void> {
	const databaseUrl = env.DatabaseUrl;
	if (!databaseUrl) {
		throw new Error("DATABASE_URL is not configured");
	}

	if (mongoose.connection.readyState !== 1) {
		await mongoose.connect(databaseUrl);
	}

	return;
}
