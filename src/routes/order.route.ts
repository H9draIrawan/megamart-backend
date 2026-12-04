import express from "express";
import middleware from "../middlewares/auth.middleware.js";
import controller from "../controllers/order.controller.js";
import validator from "../middlewares/validator.middleware.js";
import schema from "../validators/order.validator.js";

const route = express.Router();

route.get(
	"/",
	middleware.authenticateMiddleware,
	middleware.authorizeMiddleware("admin"),
	validator(schema.filterSchema),
	controller.getAllOrders,
);
route.get(
	"/user/:user_id",
	middleware.authenticateMiddleware,
	validator(schema.findUserIdSchema),
);
route.get(
	"/:id",
	middleware.authenticateMiddleware,
	middleware.authorizeMiddleware("admin"),
	validator(schema.findIdSchema),
	controller.getOrder,
);
route.post(
	"/",
	middleware.authenticateMiddleware,
	validator(schema.createSchema),
	controller.createOrder,
);
route.post(
	"/payment-gateway",
	middleware.midtransMiddleware,
	validator(schema.notificationSchema),
	controller.notificationOrder,
);
route.patch("/:id", validator(schema.updateSchema), controller.updateOrder);

export default route;
