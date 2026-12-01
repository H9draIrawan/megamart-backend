import User from "../models/user.model.js";
import bcrypt from "bcrypt";

const getAll = async ({
	filter,
	page,
	limit,
}: {
	filter: Record<string, unknown>;
	page: number;
	limit: number;
}) => {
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
		page,
		limit,
		totalCount,
		totalPages: Math.ceil(totalCount / limit),
	};
};

const getById = async (id: string) => {
	return User.findById(id).select("-password").exec();
};

const create = async (data: any) => {
	const password = await bcrypt.hash(data.password, 10);
	return User.create({ ...data, password });
};

const update = async (id: string, data: any) => {
	const updateData = { ...data };

	if (data.password) {
		updateData.password = await bcrypt.hash(data.password, 10);
	}

	return User.findByIdAndUpdate(id, updateData, {
		new: true,
		runValidators: true,
	})
		.select("-password")
		.exec();
};

const remove = async (id: string) => {
	return User.findByIdAndDelete(id).select("-password").exec();
};

export default {
	getAll,
	getById,
	create,
	update,
	remove,
};
