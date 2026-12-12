import mongoose from "mongoose";
import { randomUUID } from "crypto";

const schema = new mongoose.Schema(
	{
		_id: {
			type: String,
			default: randomUUID,
		},
		name: {
			type: String,
			required: true,
			unique: true,
		},
		description: { type: String },
		category: { type: String },
		stock: {
			type: Number,
			default: 1,
		},
		price: { type: Number },
		discount: { type: Number },
		image: { type: String },
		is_active: {
			type: Boolean,
			default: true,
		},
		fk_user_id: {
			type: mongoose.Schema.Types.String,
			ref: "user",
		},
	},
	{ timestamps: true },
);

const product = mongoose.model("product", schema);

export default product;
