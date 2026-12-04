import Joi from "joi";

const filterSchema = Joi.object({
	name: Joi.string().trim().optional(),
	category: Joi.string().trim().optional(),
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
	name: Joi.string().trim().min(4).max(16).required(),
	description: Joi.string().trim().required(),
	category: Joi.string().trim().required(),
	stock: Joi.number().min(1).required(),
	price: Joi.number().min(0).required(),
	fk_user_id: Joi.string().required(),
});

const updateSchema = Joi.object({
	id: Joi.string().trim().required(),
	name: Joi.string().trim().min(4).max(16).optional(),
	description: Joi.string().trim().optional(),
	category: Joi.string().trim().optional(),
	stock: Joi.number().min(1).optional(),
	price: Joi.number().min(0).optional(),
	fk_user_id: Joi.string().trim().required(),
});

const deleteSchema = Joi.object({
	id: Joi.string().trim().required(),
	mode: Joi.string().trim().valid("soft", "hard").required(),
});

export default {
	filterSchema,
	findIdSchema,
	findUserIdSchema,
	createSchema,
	updateSchema,
	deleteSchema,
};
