import express from "express";
import controller from "../controllers/user.controller.js";
import validator from "../middlewares/validator.middleware.js";
import schema from "../validators/user.validator.js";
import upload from "../middlewares/multer.middleware.js";
import middleware from "../middlewares/auth.middleware.js";

const route = express.Router();

route.get(
	"/",
	middleware.authorizeMiddleware("admin"),
	validator(schema.filterSchema),
	controller.getAllUsers,
);
route.get(
	"/:id",
	middleware.authorizeMiddleware("admin"),
	validator(schema.findIdSchema),
	controller.getUser,
);
route.post(
	"/",
	middleware.authorizeMiddleware("admin"),
	validator(schema.createSchema),
	upload.single("avatar"),
	controller.createUser,
);

route.put("/:id", validator(schema.updateSchema), controller.updateUser);
route.patch(
	"/avatar/:id",
	upload.single("avatar"),
	validator(schema.updateSchema),
	controller.updateUserAvatar,
);
route.delete("/:id", validator(schema.deleteSchema), controller.deleteUser);

export default route;
