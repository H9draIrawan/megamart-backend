import Joi from "joi";

const notificationSchema = Joi.object({
	order_id: Joi.string().trim().required(),
	status_code: Joi.string().trim().required(),
	gross_amount: Joi.string().trim().required(),
	signature_key: Joi.string().trim().required(),
	transaction_status: Joi.string().trim().required(),
});

export default {
	notificationSchema,
};
