import { type CookieOptions, type Request, type Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "../config/env.js";

const JWT_SECRET = env.jwtSecret;
const COOKIE_NAME = "x-auth-cookie";
const COOKIE_OPTIONS: CookieOptions = {
	httpOnly: true,
	secure: env.node === "production",
	sameSite: "lax",
	path: "/",
};

const encodeCookie = (payload: JwtPayload) => {
	const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
	return token;
};

const decodeCookie = (req: Request) => {
	const token = req.cookies?.[COOKIE_NAME];
	const payload = jwt.verify(token, JWT_SECRET) as JwtPayload;
	return payload!;
};

export default {
	decodeCookie,
	encodeCookie,
	COOKIE_NAME,
	COOKIE_OPTIONS,
};
