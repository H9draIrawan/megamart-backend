import Joi from "joi";

const createSchema = Joi.object({
	items: Joi.array().items(
		Joi.object({
			fk_product_id: Joi.string().trim().required(),
			quantity: Joi.number().min(1),
		}),
	),
});

export default {
	createSchema,
};
