import express from "express";
import controller from "../controllers/user.controller.js";
import validator from "../middlewares/validator.middleware.js";
import upload from "../utils/multer.js";
import schema from "../validators/user.validator.js";

const route = express.Router();

route.get("/", validator(schema.filterSchema), controller.getAllUsers);
route.get("/:id", validator(schema.findIdSchema), controller.getUser);
route.post(
	"/",
	validator(schema.createSchema),
	upload.single("avatar"),
	controller.createUser,
);
route.put("/:id", validator(schema.updateSchema), controller.updateUser);
route.delete("/:id", validator(schema.deleteSchema), controller.deleteUser);

export default route;
