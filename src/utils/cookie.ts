import { type CookieOptions, type Request, type Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "../config/env.js";

const AUTH_COOKIE_NAME = "x-auth-cookie";
const AUTH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000;
const JWT_SECRET = env.jwtSecret;

const getCookieOptions: CookieOptions = {
	httpOnly: true,
	secure: env.nodeEnv === "production",
	sameSite: "lax",
	path: "/",
};

const setAuthCookie = (
	res: Response,
	{ userId, email, role }: { userId: string; email: string; role: string },
	rememberMe: boolean,
) => {
	const token = jwt.sign(
		{ sub: userId, email: email, role: role },
		JWT_SECRET,
		{
			expiresIn: "7d",
		},
	);
	res.cookie(AUTH_COOKIE_NAME, token, {
		...getCookieOptions,
		maxAge: rememberMe ? AUTH_COOKIE_MAX_AGE : undefined,
	});
};

const clearAuthCookie = (res: Response) => {
	res.clearCookie(AUTH_COOKIE_NAME, getCookieOptions);
};

const decodeCookie = (req: Request) => {
	const token = req.cookies?.[AUTH_COOKIE_NAME];
	const payload = jwt.verify(token, JWT_SECRET) as JwtPayload;
	return payload!;
};

export { setAuthCookie, clearAuthCookie, decodeCookie };
