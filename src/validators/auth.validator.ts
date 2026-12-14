import Joi from "joi";

const registerSchema = Joi.object({
	username: Joi.string().trim().min(4).max(16).required(),
	email: Joi.string().trim().email().required(),
	password: Joi.string().min(8).required(),
});

const loginSchema = Joi.object({
	email: Joi.string().trim().email().required(),
	password: Joi.string().required(),
	rememberMe: Joi.boolean().required(),
});

const resendOtpSchema = Joi.object({
	email: Joi.string().trim().email().required(),
	purpose: Joi.string().trim().required(),
});

const verifyOtpSchema = Joi.object({
	otp: Joi.string().trim().required(),
});

const changePasswordSchema = Joi.object({
	password: Joi.string().min(8).required(),
	confirmPassword: Joi.string().min(8).valid(Joi.ref("password")).required(),
	changeToken: Joi.string().trim().required(),
});

export default {
	registerSchema,
	loginSchema,
	resendOtpSchema,
	verifyOtpSchema,
	changePasswordSchema,
};
