import type { Request, Response } from "express";
import service from "../services/user.service.js";
import { HttpError } from "../utils/http-error.js";
import { rmSync } from "fs";

const createUser = async (req: Request, res: Response) => {
	try {
		const value = { ...res.locals.value, avatar: req.file };
		const result = await service.create(value);
		return res
			.status(201)
			.json({ message: "Success create user", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getAllUsers = async (_req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.getAll(value);
		return res
			.status(200)
			.json({ message: "Success get all users", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getUser = async (_req: Request, res: Response) => {
	try {
		const result = await service.getById(res.locals.value.id);
		return res.status(200).json({ message: "Success get user", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const updateUser = async (_req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.update(value.id, value);
		return res
			.status(200)
			.json({ message: "Success update user", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const updateUserAvatar = async (req: Request, res: Response) => {
	try {
		const result = await service.updateAvatar(
			res.locals.value.id,
			req.file?.filename!,
		);
		return res
			.status(200)
			.json({ message: "Success update user", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const deleteUser = async (_req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.remove(value.id, value.mode);
		return res
			.status(200)
			.json({ message: "Success delete user", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const getUserByMe = async (_req: Request, res: Response) => {
	try {
		const result = await service.getById(res.locals.sub);
		return res.status(200).json({ message: "Success get user", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const updateUserByMe = async (req: Request, res: Response) => {
	try {
		const result = await service.update(res.locals.sub, req.body);
		return res
			.status(200)
			.json({ message: "Success update user", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const updateUserAvatarByMe = async (req: Request, res: Response) => {
	try {
		const result = await service.updateAvatar(
			res.locals.sub,
			req.file?.filename!,
		);
		return res
			.status(200)
			.json({ message: "Success update user", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const deleteUserByMe = async (req: Request, res: Response) => {
	try {
		const result = await service.remove(res.locals.sub);
		return res
			.status(200)
			.json({ message: "Success delete user", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

export default {
	createUser,
	getAllUsers,
	getUser,
	updateUser,
	updateUserAvatar,
	deleteUser,
	getUserByMe,
	updateUserByMe,
	updateUserAvatarByMe,
	deleteUserByMe,
};
