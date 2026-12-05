import express from "express";
import validator from "../middlewares/validator.middleware.js";
import schema from "../validators/cart.validator.js";
import controller from "../controllers/cart.controller.js";

const route = express.Router();

route.get("/", controller.getCart);
route.post("/", validator(schema.createSchema), controller.createCart);
route.put("/", controller.updateCart);
route.delete("/", controller.deletedCart);

export default route;
