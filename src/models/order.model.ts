import mongoose from "mongoose";
import { randomUUID } from "crypto";

const schema = new mongoose.Schema(
	{
		_id: {
			type: String,
			default: randomUUID,
		},
		fk_user_id: {
			type: mongoose.Schema.Types.String,
			ref: "user",
		},
		status: {
			type: String, //UNPAID, PENDING, DELIVERY, SUCCESS, CANCELED, EXPIRED
		},
		items: {
			type: [
				{
					fk_product: { type: mongoose.Schema.Types.String, ref: "product" },
					quantity: { type: Number, require: true },
					subtotal: { type: Number },
				},
			],
		},
		pricing: {
			type: {
				subtotal: { type: Number },
				shipping_cost: { type: Number },
				discount: { type: Number },
				total: { type: Number },
			},
		},
		shipping: {
			recipient: { type: String },
			phone: { type: String },
			address: { type: String },
		},
	},
	{ timestamps: true },
);

const order = mongoose.model("order", schema);

export default order;
