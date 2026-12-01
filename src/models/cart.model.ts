import mongoose from "mongoose";
import { randomUUID } from "crypto";

const schema = new mongoose.Schema(
	{
		_id: {
			type: String,
			default: randomUUID,
		},
		items: {
			type: [
				{
					fk_product: { type: mongoose.Schema.Types.String, ref: "product" },
					quantity: { type: Number, require: true },
				},
			],
		},
		fk_user_id: {
			type: mongoose.Schema.Types.String,
			ref: "user",
		},
	},
	{ timestamps: true },
);

const cart = mongoose.model("cart", schema);

export default cart;
