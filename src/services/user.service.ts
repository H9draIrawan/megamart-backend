import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import { HttpError } from "../utils/http-error.js";

const getAll = async (value: Record<string, unknown>) => {
	const page: number = Number(value?.page ?? 1);
	const limit: number = Number(value?.limit ?? 10);

	const filter: Record<string, unknown> = {
		$or: [
			value.username && {
				username: { $regex: value?.username, $options: "i" },
			},
			value.email && { email: { $regex: value?.email, $options: "i" } },
		].filter(Boolean),
	};

	const [users, totalCount] = await Promise.all([
		User.find(filter)
			.select("-password")
			.skip((page - 1) * limit)
			.limit(limit)
			.exec(),
		User.countDocuments(filter),
	]);

	return {
		data: users,
		page: page,
		limit: limit,
		totalCount,
		totalPages: Math.ceil(totalCount / limit),
	};
};

const getById = async (id: string) => {
	const user = await User.findById(id).select("-password").exec();
	if (!user) throw new HttpError(404, "User not found");
	return user;
};

const create = async (data: Record<string, unknown>) => {
	const existingUser = await User.findOne({
		$or: [{ username: String(data.username) }, { email: String(data.email) }],
	});

	if (existingUser) throw new HttpError(400, "User already exist");

	const password = bcrypt.hashSync(String(data.password), 10);
	const createdUser = await User.create({ ...data, password });
	if (!createdUser) throw new HttpError(400, "User failed");
	return createdUser.toObject();
};

const update = async (id: string, data: Record<string, unknown>) => {
	const updateData = { ...data };

	if (data.password) {
		updateData.password = bcrypt.hashSync(String(data.password), 10);
	}

	const updatedUser = await User.findByIdAndUpdate(id, updateData, {
		new: true,
		runValidators: true,
	})
		.select("-password")
		.exec();

	if (!updatedUser) {
		throw new HttpError(404, "User not found");
	}

	return updatedUser;
};

const updateAvatar = async (id: string, filename: string) => {
	const updatedUser = await User.findByIdAndUpdate(
		id,
		{
			avatar: `/uploads/avatar/${filename}`,
		},
		{
			new: true,
			runValidators: true,
		},
	)
		.select("-password")
		.exec();

	if (!updatedUser) {
		throw new HttpError(404, "User not found");
	}

	return updatedUser;
};

const remove = async (id: string, mode: string = "soft") => {
	if (mode === "soft") {
		const deleteUser = await User.findOneAndUpdate(
			{ _id: id, status: { $ne: "deleted" } },
			{
				status: "deleted",
			},
			{
				new: true,
				runValidators: true,
			},
		)
			.select("-password")
			.exec();

		if (deleteUser) {
			return deleteUser;
		}

		const existingUser = await User.findById(id).select("status").exec();
		if (existingUser?.status === "deleted") {
			throw new HttpError(409, "User already deleted");
		}

		throw new HttpError(404, "User not found");
	}

	const deletedUser = await User.findByIdAndDelete(id)
		.select("-password")
		.exec();

	if (!deletedUser) {
		throw new HttpError(404, "User not found");
	}

	return deletedUser;
};

export default {
	getAll,
	getById,
	create,
	update,
	updateAvatar,
	remove,
};
