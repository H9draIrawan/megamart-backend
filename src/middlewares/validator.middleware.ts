import type { Request, Response, NextFunction } from "express";
import type { Schema } from "joi";

const validator =
	(schema: Schema) => (req: Request, res: Response, next: NextFunction) => {
		const { error, value } = schema.validate(
			{
				...req.body,
				...req.params,
				...req.query,
			},
			{
				abortEarly: true,
				convert: true,
				stripUnknown: true,
			},
		);

		if (error) {
			return res.status(400).json({
				message: "Validation Error",
				errors: error.details.map((d) => d.message),
			});
		}

		res.locals.value = value;
		next();
	};

export default validator;
