import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import path from "node:path";
import { env } from "./config/env.js";
import { connectMongoDB } from "./config/mongodb.js";
import { connectRedis } from "./config/redis.js";
import route from "./routes/route.js";

const app = express();
const port = Number(env.port);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
	cors({
		origin: env.corsOrigin,
		credentials: true,
	}),
);

app.use("/api/v1", route);
app.use(
	"/uploads",
	express.static(path.resolve(process.cwd(), "public/uploads")),
);

async function startServer(): Promise<void> {
	await Promise.all([connectMongoDB(), connectRedis()]);
	console.log("MongoDB connected");
	console.log("Redis connected");

	app.listen(port, () => {
		console.log(`[Server] Running at http://localhost:${port}`);
	});
}

startServer().catch((error: unknown) => {
	console.error("[Server] Startup failed", error);
	process.exitCode = 1;
});
