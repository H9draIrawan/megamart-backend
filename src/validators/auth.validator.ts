import Joi from "joi";

const registerSchema = Joi.object({
	username: Joi.string().trim().min(4).max(16).required(),
	email: Joi.string().trim().email().required(),
	password: Joi.string()
		.min(8)
		.pattern(
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
		)
		.required(),
});

const loginSchema = Joi.object({
	email: Joi.string().trim().email().required(),
	password: Joi.string().required(),
	rememberMe: Joi.boolean().required(),
});

export default { registerSchema, loginSchema };
