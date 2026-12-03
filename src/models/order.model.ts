import mongoose from "mongoose";
import { randomUUID } from "crypto";

const schema = new mongoose.Schema(
	{
		_id: {
			type: String,
			default: randomUUID,
		},
		transaction_details: {
			order_id: { type: String },
			gross_amount: { type: Number },
		},
		item_details: [
			{
				id: { type: String },
				price: { type: Number },
				quantity: { type: Number },
				name: { type: String },
				category: { type: String },
				merchant_name: { type: String },
				url: { type: String },
			},
		],
		customer_details: {
			email: { type: String },
			phone: { type: String },
			shipping_address: {
				address: { type: String },
				city: { type: String },
				postal_code: { type: String },
				country_code: { type: String },
			},
		},
		status: { type: String }, //UNPAID, PENDING, DELIVERY, SUCCESS, CANCELED, EXPIRED
		fk_customer_id: {
			type: mongoose.Schema.Types.String,
			ref: "user",
		},
		fk_merchant_id: {
			type: mongoose.Schema.Types.String,
			ref: "user",
		},
	},
	{ timestamps: true },
);

const order = mongoose.model("order", schema);

export default order;
