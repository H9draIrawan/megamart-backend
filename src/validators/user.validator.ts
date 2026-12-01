import Joi from "joi";

const filterSchema = Joi.object({
	username: Joi.string().trim().allow("").optional(),
	email: Joi.string().trim().allow("").optional(),
	page: Joi.number().min(1).default(1),
	limit: Joi.number().min(10).max(50).default(10),
});

const createUserSchema = Joi.object({
	username: Joi.string().trim().min(4).max(16).required(),
	email: Joi.string().trim().email().required(),
	password: Joi.string()
		.min(8)
		.pattern(
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
		)
		.required(),
	phone: Joi.string()
		.trim()
		.pattern(/^[0-9+\-\s()]+$/)
		.min(8)
		.max(15)
		.required(),
	address: Joi.string().trim().required(),
	role: Joi.string().trim().valid("admin", "customer").required(),
});

export default { filterSchema, createUserSchema };
