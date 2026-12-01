import type { Request, Response } from "express";
import service from "../services/user.service.js";

const createUser = async () => {};

const getAllUser = async (req: Request, res: Response) => {
	try {
		const { username, email, page, limit } = res.locals.value;

		const filter = {
			$or: [
				username && { username: { $regex: username, $options: "i" } },
				email && { email: { $regex: email, $options: "i" } },
			].filter(Boolean),
		};

		const result = await service.getAll({
			filter,
			page,
			limit,
		});
		return res.status(200).json(result);
	} catch (error) {
		console.log(error);
		return res.status(500).send({
			message: "Internal server error",
		});
	}
};

const getUser = async () => {};

const updateUser = async () => {};

const deleteUser = async () => {};

export default { createUser, getAllUser, getUser, updateUser, deleteUser };
