import type { Request, Response } from "express";
import service from "../services/payment-gateway.service.js";
import { HttpError } from "../utils/http-error.js";

const notificationOrder = async (req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.notificationMidtrans(value);
		return res
			.status(200)
			.json({ message: "Success notification order", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

export default {
	notificationOrder,
};
