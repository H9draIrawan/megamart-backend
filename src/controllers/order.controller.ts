import type { Request, Response } from "express";
import service from "../services/order.service.js";
import { HttpError } from "../utils/http-error.js";

const createOrder = async (_req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.create(value);
		return res
			.status(201)
			.json({ message: "Success create order", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getAllOrders = async (_req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.getAll(value);
		return res
			.status(200)
			.json({ message: "Success get all orders", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getOrder = async (_req: Request, res: Response) => {
	try {
		const result = await service.getById(res.locals.value.id);
		return res.status(200).json({ message: "Success get order", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getOrderByUser = async (_req: Request, res: Response) => {
	try {
		const result = await service.getByUser(res.locals.value.user_id);
		return res.status(200).json({ message: "Success get order", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const updateOrder = async (_req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.update(value.id, value);
		return res
			.status(200)
			.json({ message: "Success update order", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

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
	createOrder,
	getAllOrders,
	getOrder,
	getOrderByUser,
	updateOrder,
	notificationOrder,
};
