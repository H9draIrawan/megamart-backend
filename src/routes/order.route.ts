import express from "express";
import controller from "../controllers/order.controller.js";
import validator from "../middlewares/validator.middleware.js";
import schema from "../validators/order.validator.js";

const route = express.Router();

route.get("/", validator(schema.filterSchema), controller.getAllOrders);
route.get("/user/:user_id", validator(schema.findUserIdSchema));
route.get("/:id", validator(schema.findIdSchema), controller.getOrder);
route.post("/", validator(schema.createSchema), controller.createOrder);
route.put(
	"/payment-gateway",
	validator(schema.updateSchema),
	controller.notificationOrder,
);
route.put("/:id", validator(schema.updateSchema), controller.updateOrder);

export default route;
