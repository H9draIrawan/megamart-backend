import Order from "../models/order.model.js";
import { HttpError } from "../utils/http-error.js";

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
	notificationMidtrans,
};
