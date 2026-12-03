import axios from "axios";
import { env } from "../config/env.js";

const options = {
	method: "POST",
	url: "https://app.sandbox.midtrans.com/snap/v1/transactions",
	headers: {
		accept: "application/json",
		"content-type": "application/json",
		authorization:
			"Basic " + Buffer.from(env.serverKey + ":", "utf8").toString("base64"),
	},
	data: {},
};

export const createPaymentGateway = async (
	transaction_details: Record<string, unknown>,
	item_details: Record<string, unknown>[],
	customer_details: Record<string, unknown>,
) => {
	const data: Record<string, unknown> = {
		transaction_details: transaction_details,
		item_details: item_details,
		customer_details: customer_details,
	};

	options.data = data;

	return axios.request(options).then((res) => res.data);
};
