import mongoose from "mongoose";
import { randomUUID } from "crypto";

const schema = new mongoose.Schema(
	{
		_id: {
			type: String,
			default: randomUUID,
		},
		username: {
			type: String,
			required: true,
			unique: true,
		},
		email: {
			type: String,
			required: true,
			unique: true,
		},
		password: {
			type: String,
			required: true,
		},
		phone: { type: String },
		address: { type: String },
		city: { type: String },
		postal_code: { type: String },
		country_code: { type: String },
		avatar: { type: String },
		role: {
			type: String,
			default: "customer", // customer, admin
		},
		status: {
			type: String,
			default: "pending", // pending, active, suspended, deleted
		},
	},
	{ timestamps: true },
);

const user = mongoose.model("user", schema);

export default user;
