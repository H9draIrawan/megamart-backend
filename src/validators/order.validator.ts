import Joi from "joi";

const filterSchema = Joi.object({
	status: Joi.string().trim().optional(),
	startDate: Joi.date().iso().optional(),
	endDate: Joi.date().iso().min(Joi.ref("startDate")).optional(),
	page: Joi.number().min(1).default(1),
	limit: Joi.number().min(10).max(50).default(10),
});

const createSchema = Joi.object({
	status: Joi.string().trim().required(),
	items: Joi.array()
		.items(
			Joi.object({
				fk_product: Joi.string().required(),
				quantity: Joi.number(),
				subtotal: Joi.number(),
			}),
		)
		.single()
		.required(),
	pricing: Joi.object({
		subtotal: Joi.number(),
		shipping_cost: Joi.number(),
		discount: Joi.number(),
		total: Joi.number(),
	}).required(),
	shipping: Joi.object({
		recipient: Joi.string().trim().required(),
		phone: Joi.string().trim().required(),
		address: Joi.string().trim().required(),
	}).required(),
});

const updateSchema = Joi.object({
	id: Joi.string().required(),
	status: Joi.string().trim().required(),
});

export default {
	filterSchema,
	createSchema,
	updateSchema,
};
