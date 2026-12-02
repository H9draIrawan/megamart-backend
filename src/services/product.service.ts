import Product from "../models/product.model.js";
import bcrypt from "bcrypt";
import { HttpError } from "../utils/http-error.js";

const getAll = async (value: Record<string, unknown>) => {
	const page: number = Number(value?.page ?? 1);
	const limit: number = Number(value?.limit ?? 10);

	const filter: Record<string, unknown> = {
		$or: [
			value.name && {
				name: { $regex: value?.name, $options: "i" },
			},
			value.description && {
				description: { $regex: value?.description, $options: "i" },
			},
		].filter(Boolean),
	};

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
	const product = await Product.findById(id).exec();
	if (!product) throw new HttpError(404, "Product not found");
	return Product.findById(id).exec();
};

const create = async (data: Record<string, unknown>) => {
	const createdProduct = await Product.create({ ...data });
	if (!createdProduct) throw new HttpError(400, "Product create fail");
	return createdProduct.toObject();
};

const update = async (id: string, data: any) => {
	const updateData = { ...data };

	const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
		new: true,
		runValidators: true,
	}).exec();

	if (!updatedProduct) {
		throw new HttpError(404, "Product not found");
	}

	return updatedProduct;
};

const remove = async (id: string) => {
	const deletedProduct = await Product.findByIdAndDelete(id).exec();

	if (!deletedProduct) {
		throw new HttpError(404, "User not found");
	}

	return deletedProduct;
};

export default {
	getAll,
	getById,
	create,
	update,
	remove,
};
