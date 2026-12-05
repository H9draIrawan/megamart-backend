import express from "express";
import middleware from "../middlewares/auth.middleware.js";
import validator from "../middlewares/validator.middleware.js";
import schema from "../validators/payment-gateway.validators.js";
import controller from "../controllers/payment-gateway.controller.js";
const route = express.Router();

route.post(
	"/notification",
	middleware.midtransMiddleware,
	validator(schema.notificationSchema),
	controller.notificationOrder,
);

export default route;
