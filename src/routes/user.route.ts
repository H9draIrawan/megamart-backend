import express from "express";
import controller from "../controllers/user.controller.js";
import validator from "../middlewares/validator.middleware.js";
import schema from "../validators/user.validator.js";

const route = express.Router();

route.get("/", validator(schema.filterSchema), controller.getAllUser);

export default route;
