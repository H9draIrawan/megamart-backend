import Product from "../models/product.model.js";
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
	const [products, totalCount] = await Promise.all([
		Product.find(filter)
			.skip((page - 1) * limit)
			.limit(limit)
			.exec(),
		Product.countDocuments(filter),
	]);

	return {
		data: products,
		page,
		limit,
		totalCount,
		totalPages: Math.ceil(totalCount / limit),
	};
};

const getById = async (id: string) => {
	return Product.findById(id).exec();
};

const create = async (data: any) => {
	const password = await bcrypt.hash(data.password, 10);
	return Product.create({ ...data, password });
};

const update = async (id: string, data: any) => {
	const updateData = { ...data };

	if (data.password) {
		updateData.password = await bcrypt.hash(data.password, 10);
	}

	return Product.findByIdAndUpdate(id, updateData, {
		new: true,
		runValidators: true,
	}).exec();
};

const remove = async (id: string) => {
	return Product.findByIdAndDelete(id).exec();
};

export default {
	getAll,
	getById,
	create,
	update,
	remove,
};
