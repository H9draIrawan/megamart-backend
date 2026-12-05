import type { Request, Response } from "express";
import service from "../services/cart.service.js";
import { HttpError } from "../utils/http-error.js";

const createCart = async (req: Request, res: Response) => {
	try {
		const value = { ...res.locals.value, fk_user_id: res.locals.sub };
		const result = await service.create(value);
		return res
			.status(201)
			.json({ message: "Success create cart", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getCart = async (req: Request, res: Response) => {
	try {
		const result = await service.getById(res.locals.sub);
		return res.status(200).json({ message: "Success get cart", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const updateCart = async (req: Request, res: Response) => {
	try {
		const result = await service.update(res.locals.sub, req.body);
		return res
			.status(201)
			.json({ message: "Success update cart", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const deletedCart = async (req: Request, res: Response) => {
	try {
		const result = await service.remove(res.locals.sub);
		return res
			.status(200)
			.json({ message: "Success delete cart", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

export default {
	getCart,
	createCart,
	updateCart,
	deletedCart,
};
