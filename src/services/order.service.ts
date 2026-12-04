import { stat } from "fs";
import Order from "../models/order.model.js";
import { HttpError } from "../utils/http-error.js";
import { createPaymentGateway } from "../utils/payment-gateway.js";

const getAll = async (value: Record<string, unknown>) => {
	const page: number = Number(value?.page ?? 1);
	const limit: number = Number(value?.limit ?? 10);

	const filter: Record<string, unknown> = {
		$or: [
			value.status && {
				status: value.status,
			},
			value.start_date && { createAt: { $gte: value.start_date } },
			value.end_date && { createAt: { $lte: value.end_date } },
		].filter(Boolean),
	};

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
	const order = await Order.findById(id).exec();
	if (!order) throw new HttpError(404, "Order not found");
	return order;
};

const getByUser = async (user_id: string) => {
	const order = await Order.findOne({ fk_user_id: user_id }).exec();
	if (!order) throw new HttpError(404, "Order not found");
	return order;
};

const create = async (data: Record<string, unknown>) => {
	const createdOrder = await Order.create({ ...data });
	if (!createdOrder) throw new HttpError(400, "Order failed");

	const payment = await createPaymentGateway(
		createdOrder.transaction_details!,
		createdOrder.item_details!.map((item) => item.toObject()),
		createdOrder.customer_details!,
	);

	if (!payment) throw new HttpError(400, "Payment gateway failed");

	return {
		createdOrder,
		payment,
	};
};

const update = async (id: string, data: Record<string, unknown>) => {
	const updateData = { ...data };

	const updatedOrder = await Order.findByIdAndUpdate(id, updateData, {
		new: true,
		runValidators: true,
	}).exec();

	if (!updatedOrder) {
		throw new HttpError(404, "Order not found");
	}

	return updatedOrder;
};

const notificationMidtrans = async (data: Record<string, unknown>) => {
	const transactionStatus = String(data.transaction_status);
	let status: string;
	switch (transactionStatus) {
		case "settlement":
		case "capture":
			status = "paid";
			break;
		case "pending":
			status = "pending";
			break;
		case "deny":
		case "cancel":
		case "expire":
			status = "failed";
			break;
		default:
			throw new HttpError(400, "Invalid transaction status");
	}

	const updatedOrder = await Order.findOneAndUpdate(
		{ "transaction_details.order_id": String(data.order_id) },
		{ status: status },
		{
			new: true,
			runValidators: true,
		},
	).exec();

	if (!updatedOrder) {
		throw new HttpError(404, "Order not found");
	}

	return updatedOrder;
};

export default {
	getAll,
	getById,
	getByUser,
	create,
	update,
	notificationMidtrans,
};
