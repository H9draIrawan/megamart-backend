import { createHash, timingSafeEqual } from "crypto";
import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";
import cookie from "../utils/cookie.js";

const authenticateMiddleware = (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	try {
		const payload = cookie.decodeCookie(req);
		const { sub, email, role } = payload;

		res.locals.sub = sub;
		res.locals.email = email;
		res.locals.role = role;

		next();
	} catch {
		return res.status(401).send({ message: "Unauthorized" });
	}
};

const authorizeMiddleware = (allowedRoles: string) => {
	return (_req: Request, res: Response, next: NextFunction) => {
		const role = res.locals.role;
		if (!allowedRoles.includes(role)) {
			return res.status(403).send({ message: "Forbidden" });
		}

		next();
	};
};

const midtransMiddleware = (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	const { order_id, status_code, gross_amount, signature_key } = req.body || {};
	const serverKey = env.serverKey;

	if (
		!order_id ||
		!status_code ||
		!gross_amount ||
		!signature_key ||
		!serverKey
	) {
		return res.status(400).json({ message: "Invalid webhook payload" });
	}

	const rawString = `${order_id}${status_code}${gross_amount}${serverKey}`;
	const expected = createHash("sha512").update(rawString).digest("hex");

	const actualBuf = Buffer.from(String(signature_key), "utf8");
	const expectedBuf = Buffer.from(expected, "utf8");

	const valid =
		actualBuf.length === expectedBuf.length &&
		timingSafeEqual(actualBuf, expectedBuf);

	if (!valid) {
		return res.status(401).json({ message: "Invalid Midtrans signature" });
	}

	next();
};

export default {
	authenticateMiddleware,
	authorizeMiddleware,
	midtransMiddleware,
};
