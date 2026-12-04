import express from "express";
import controller from "../controllers/product.controller.js";
import validator from "../middlewares/validator.middleware.js";
import schema from "../validators/product.validator.js";

const route = express.Router();

route.get("/", validator(schema.filterSchema), controller.getAllProducts);
route.get(
	"/user/:user_id",
	validator(schema.findUserIdSchema),
	controller.getProductByUser,
);
route.get("/:id", validator(schema.findIdSchema), controller.getProduct);

route.post("/", validator(schema.createSchema), controller.createProduct);

route.put("/:id", validator(schema.updateSchema), controller.updateProduct);

route.delete("/:id", validator(schema.deleteSchema), controller.deleteProduct);

export default route;
