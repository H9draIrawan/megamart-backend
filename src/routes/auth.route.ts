import express from "express";
import controller from "../controllers/auth.controller.js";
import validator from "../middlewares/validator.middleware.js";
import schema from "../validators/auth.validator.js";

const route = express.Router();

route.post("/register", validator(schema.registerSchema), controller.register);
route.post("/login", validator(schema.loginSchema), controller.login);
route.post("/logout", controller.logout);
route.post(
	"/resend-otp",
	validator(schema.resendOtpSchema),
	controller.resendOtp,
);
route.post(
	"/activate",
	validator(schema.verifyOtpSchema),
	controller.activationUser,
);
route.post(
	"/password/verify-otp",
	validator(schema.verifyOtpSchema),
	controller.verifyOtp,
);
route.post(
	"/password/change-password",
	validator(schema.changePasswordSchema),
	controller.changePassword,
);

export default route;
