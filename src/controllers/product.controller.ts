import type { Request, Response } from "express";
import service from "../services/product.service.js";
import { HttpError } from "../utils/http-error.js";

const createProduct = async (_req: Request, res: Response) => {
	try {
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getAllProducts = async (_req: Request, res: Response) => {
	try {
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getProduct = async (_req: Request, res: Response) => {
	try {
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const updateProduct = async (_req: Request, res: Response) => {
	try {
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const deleteProduct = async (_req: Request, res: Response) => {
	try {
	} catch (error) {
		return HttpError.send(res, error);
	}
};

export default {
	createProduct,
	getAllProducts,
	getProduct,
	updateProduct,
	deleteProduct,
};
