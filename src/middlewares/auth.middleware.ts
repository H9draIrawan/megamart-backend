import type { Request, Response, NextFunction } from "express";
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
		return res.status(401).send("Unauthorized");
	}
};

const authorizeMiddleware = (allowedRoles: string) => {
	return (req: Request, res: Response, next: NextFunction) => {
		const role = res.locals.role;
		if (!allowedRoles.includes(role)) {
			return res.status(403).send("Forbidden");
		}

		next();
	};
};

export default { authenticateMiddleware, authorizeMiddleware };
