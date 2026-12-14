import express from "express";
import controller from "../controllers/user.controller.js";
import validator from "../middlewares/validator.middleware.js";
import schema from "../validators/user.validator.js";
import upload from "../middlewares/multer.middleware.js";
import middleware from "../middlewares/auth.middleware.js";

const route = express.Router();

//? user me
route.get("/me", controller.getUserByMe);
route.put("/me", controller.updateUserByMe);
route.patch("/me/avatar", controller.updateUserAvatarByMe);
route.delete("/me", controller.deleteUserByMe);

//* user admin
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
route.put(
	"/:id",
	middleware.authorizeMiddleware("admin"),
	validator(schema.updateSchema),
	controller.updateUser,
);
route.patch(
	"/avatar/:id",
	middleware.authorizeMiddleware("admin"),
	upload.single("avatar"),
	validator(schema.updateSchema),
	controller.updateUserAvatar,
);
route.delete(
	"/:id",
	middleware.authorizeMiddleware("admin"),
	validator(schema.deleteSchema),
	controller.deleteUser,
);

export default route;
