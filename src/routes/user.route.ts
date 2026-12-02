import express from "express";
import controller from "../controllers/user.controller.js";
import validator from "../middlewares/validator.middleware.js";
import schema from "../validators/user.validator.js";

const route = express.Router();

route.get("/", validator(schema.filterSchema), controller.getAllUser);
route.get("/:id", validator(schema.getSchema), controller.getUser);
route.post("/", validator(schema.createSchema), controller.createUser);
route.put("/", validator(schema.updateSchema), controller.updateUser);
route.delete("/", validator(schema.deleteSchema), controller.deleteUser);

export default route;
