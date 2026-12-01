import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";
import { env } from "./config/env.js";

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

app.listen(port, () => {
	console.log(`[Server] Running at http://localhost:${port}`);
});
