import express from "express";
import middleware from "../middlewares/auth.middleware.js";
import controller from "../controllers/order.controller.js";
import validator from "../middlewares/validator.middleware.js";
import schema from "../validators/order.validator.js";

const route = express.Router();

route.get("/me", controller.getOrderByMe);

route.get(
	"/",
	middleware.authorizeMiddleware("admin"),
	validator(schema.filterSchema),
	controller.getAllOrders,
);
route.get("/user/:user_id", validator(schema.findUserIdSchema));
route.get(
	"/:id",
	middleware.authorizeMiddleware("admin"),
	validator(schema.findIdSchema),
	controller.getOrder,
);
route.post("/", validator(schema.createSchema), controller.createOrder);
route.patch("/:id", validator(schema.updateSchema), controller.updateOrder);

export default route;
