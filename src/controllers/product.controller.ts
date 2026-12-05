import type { Request, Response } from "express";
import service from "../services/product.service.js";
import { HttpError } from "../utils/http-error.js";

const createProduct = async (req: Request, res: Response) => {
	try {
		const value = { ...res.locals.value, image: req.file?.filename };
		const result = await service.create(value);
		return res
			.status(201)
			.json({ message: "Success create product", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getAllProducts = async (_req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.getAll(value);
		return res
			.status(200)
			.json({ message: "Success get all products", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getProduct = async (_req: Request, res: Response) => {
	try {
		const result = await service.getById(res.locals.value.id);
		return res
			.status(200)
			.json({ message: "Success get product", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getProductByUser = async (_req: Request, res: Response) => {
	try {
		const result = await service.getByUser(res.locals.value.user_id);
		return res
			.status(200)
			.json({ message: "Success get product", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const updateProduct = async (_req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.update(value.id, value);
		return res
			.status(200)
			.json({ message: "Success update product", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const deleteProduct = async (_req: Request, res: Response) => {
	try {
		const result = await service.remove(res.locals.value.id);
		return res
			.status(200)
			.json({ message: "Success delete product", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

export default {
	createProduct,
	getAllProducts,
	getProduct,
	getProductByUser,
	updateProduct,
	deleteProduct,
};
