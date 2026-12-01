import Order from "../models/product.model.js";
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
	const [orders, totalCount] = await Promise.all([
		Order.find(filter)
			.skip((page - 1) * limit)
			.limit(limit)
			.exec(),
		Order.countDocuments(filter),
	]);

	return {
		data: orders,
		page,
		limit,
		totalCount,
		totalPages: Math.ceil(totalCount / limit),
	};
};

const getById = async (id: string) => {
	return Order.findById(id).exec();
};

const create = async (data: any) => {
	const password = await bcrypt.hash(data.password, 10);
	return Order.create({ ...data, password });
};

const update = async (id: string, data: any) => {
	const updateData = { ...data };

	if (data.password) {
		updateData.password = await bcrypt.hash(data.password, 10);
	}

	return Order.findByIdAndUpdate(id, updateData, {
		new: true,
		runValidators: true,
	}).exec();
};

const remove = async (id: string) => {
	return Order.findByIdAndDelete(id).exec();
};

export default {
	getAll,
	getById,
	create,
	update,
	remove,
};
