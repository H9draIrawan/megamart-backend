import Cart from "../models/cart.model.js";
import { HttpError } from "../utils/http-error.js";

const create = async (data: Record<string, unknown>) => {
	const createdCart = await Cart.create({ ...data });
	if (!createdCart) throw new HttpError(400, "Cart failed");
	return createdCart.toObject();
};

const getById = async (user_id: string) => {
	const cart = await Cart.findOne({ fk_user_id: user_id }).exec();
	if (!cart) throw new HttpError(404, "Cart not found");
	return cart;
};

const update = async (user_id: string, data: Record<string, unknown>) => {
	const updateData = { ...data };

	const updatedCart = await Cart.findOneAndUpdate(
		{ fk_user_id: user_id },
		updateData,
		{
			new: true,
			runValidators: true,
		},
	).exec();

	if (!updatedCart) {
		throw new HttpError(404, "Cart not found");
	}

	return updatedCart;
};

const remove = async (user_id: string) => {
	const deletedCart = await Cart.findOneAndDelete({
		fk_user_id: user_id,
	}).exec();

	if (!deletedCart) {
		throw new HttpError(404, "User not found");
	}

	return deletedCart;
};

export default {
	getById,
	create,
	update,
	remove,
};
