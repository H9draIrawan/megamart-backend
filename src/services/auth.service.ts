import bcrypt from "bcrypt";
import type { Response } from "express";
import { type JwtPayload } from "jsonwebtoken";
import User from "../models/user.model.js";
import cookie from "../utils/cookie.js";
import { HttpError } from "../utils/http-error.js";
import otp from "../utils/otp.js";
import email from "../utils/email.js";

const setCookie = async (
	res: Response,
	data: Record<string, unknown>,
	rememberMe: boolean,
) => {
	const payload: JwtPayload = {
		...data,
	};
	const token = cookie.encodeCookie(payload);
	res.cookie(cookie.COOKIE_NAME, token, {
		...cookie.COOKIE_OPTIONS,
		maxAge: rememberMe ? 604800000 : undefined,
	});
};

const clearCookie = async (res: Response) => {
	res.clearCookie(cookie.COOKIE_NAME, cookie.COOKIE_OPTIONS);
};

const register = async (data: Record<string, unknown>) => {
	const password = bcrypt.hashSync(String(data.password), 10);
	const createdUser = await User.create({ ...data, password });
	if (!createdUser) throw new HttpError(400, "User failed");
	return createdUser.toObject();
};

const login = async (data: Record<string, unknown>) => {
	const user = await User.findOne({ email: String(data.email) }).exec();
	if (!user) throw new HttpError(404, "User not found");

	const hashing = bcrypt.compareSync(String(data.password), user.password);
	if (!hashing) throw new HttpError(400, "Password not match");

	if (user.status === "pending") throw new HttpError(400, "User not active");
	if (user.status === "suspended")
		throw new HttpError(400, "User is suspended");
	if (user.status === "deleted") throw new HttpError(400, "User deleted");

	return {
		sub: user._id,
		email: user.email,
		role: user.role,
	};
};

const resendOtp = async (data: Record<string, unknown>) => {
	const user = await User.findOne({ email: String(data.email) }).exec();
	if (!user) throw new HttpError(404, "User not found");

	const generateOtp = await otp.generateOtp();
	await otp.storeOtp(`otp:activate:${user.email}`, generateOtp);
	await email.sendOtp(user.email, generateOtp);
};

const verifyOtp = async (data: Record<string, unknown>) => {
	const user = await User.findOne({
		email: String(data.email),
		status: "pending",
	}).exec();
	if (!user) throw new HttpError(404, "User not found");

	const verifyOtp = await otp.verifyOtp(
		`otp:activate:${user.email}`,
		String(data.otp),
	);
	if (!verifyOtp) throw new HttpError(400, "Otp invalid");
	await User.findByIdAndUpdate(user._id, { status: "active" });
};

export default {
	setCookie,
	clearCookie,
	register,
	login,
	resendOtp,
	verifyOtp,
};
