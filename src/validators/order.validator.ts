import Joi from "joi";
import order from "../models/order.model.js";

const filterSchema = Joi.object({
	status: Joi.string().trim().optional(),
	start_date: Joi.date().iso().optional(),
	end_date: Joi.date().iso().min(Joi.ref("start_date")).optional(),
	page: Joi.number().min(1).default(1),
	limit: Joi.number().min(10).max(50).default(10),
});

const findIdSchema = Joi.object({
	id: Joi.string().trim().required(),
});

const findUserIdSchema = Joi.object({
	user_id: Joi.string().trim().required(),
});

const createSchema = Joi.object({
	transaction_details: Joi.object({
		order_id: Joi.string().trim().required(),
		gross_amount: Joi.number().min(0).required(),
	}).required(),
	item_details: Joi.array()
		.items(
			Joi.object({
				id: Joi.string().trim().required(),
				price: Joi.number().min(0).required(),
				quantity: Joi.number().min(0).required(),
				name: Joi.string().trim().required(),
				category: Joi.string().trim().required(),
				merchant_name: Joi.string().trim().required(),
				url: Joi.string().trim().required(),
			}),
		)
		.single()
		.required(),
	customer_details: Joi.object({
		email: Joi.string().trim().required(),
		phone: Joi.string().trim().required(),
		shipping_address: Joi.object({
			address: Joi.string().trim().required(),
			city: Joi.string().trim().required(),
			postal_code: Joi.string().trim().required(),
			country_code: Joi.string().trim().required(),
		}),
	}).required(),
	status: Joi.string().trim().required(),
	fk_customer_id: Joi.string().required(),
	fk_merchant_id: Joi.string().required(),
});

const updateSchema = Joi.object({
	id: Joi.string().trim().required(),
	status: Joi.string().trim().required(),
});

const notificationSchema = Joi.object({
	order_id: Joi.string().trim().required(),
	status_code: Joi.string().trim().required(),
	gross_amount: Joi.string().trim().required(),
	signature_key: Joi.string().trim().required(),
	transaction_status: Joi.string().trim().required(),
});

export default {
	filterSchema,
	findIdSchema,
	findUserIdSchema,
	createSchema,
	updateSchema,
	notificationSchema,
};
