import bcrypt from "bcrypt";
import type { Response } from "express";
import { type JwtPayload } from "jsonwebtoken";
import User from "../models/user.model.js";
import cookie from "../utils/cookie.js";
import { HttpError } from "../utils/http-error.js";
import otp from "../utils/one-time-password.js";
import email from "../utils/email.js";
import changeToken from "../utils/change-token.js";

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
	const existingUser = await User.findOne({
		$or: [{ username: String(data.username) }, { email: String(data.email) }],
	});

	if (existingUser) throw new HttpError(400, "User already exist");

	const password = bcrypt.hashSync(String(data.password), 10);
	const createdUser = await User.create({ ...data, password });
	if (!createdUser) throw new HttpError(400, "User failed");
	return createdUser.toObject();
};

const login = async (data: Record<string, unknown>) => {
	const user = await User.findOne({ email: String(data.email) }).exec();
	if (!user) throw new HttpError(404, "User not found");

	const hashing = bcrypt.compareSync(String(data.password), user.password);
	if (!hashing) throw new HttpError(401, "Password not match");

	if (user.status === "pending") throw new HttpError(403, "User not active");
	if (user.status === "suspended")
		throw new HttpError(403, "User is suspended");
	if (user.status === "deleted") throw new HttpError(410, "User deleted");

	return {
		sub: user._id,
		email: user.email,
		role: user.role,
	};
};

const resendOtp = async (data: Record<string, unknown>) => {
	const user = await User.findOne({ email: String(data.email) }).exec();
	if (!user) throw new HttpError(404, "User not found");

	const generatedOtp = otp.generateOtp();
	const stored = await otp.storeOtp(generatedOtp, {
		email: user.email,
		purpose: String(data.purpose),
	});

	if (!stored) {
		throw new HttpError(503, "Unable to generate OTP");
	}

	await email.sendOtp(user.email, generatedOtp);
};

const activationUser = async (data: Record<string, unknown>) => {
	const otpData = await otp.verifyOtp(String(data.otp));
	if (!otpData) throw new HttpError(400, "Otp invalid");
	if (String(otpData.purpose) !== "activate-user")
		throw new HttpError(400, "Otp purpose invalid");

	const user = await User.findOne({ email: String(otpData.email) }).exec();
	if (!user) {
		throw new HttpError(404, "User not found");
	}

	if (user.status === "active") {
		return { message: "Account already active", email: user.email };
	}

	await User.findByIdAndUpdate(user._id, { status: "active" }).exec();

	return {
		message: "Account activated successfully",
		email: user.email,
	};
};

const verifyOtp = async (data: Record<string, unknown>) => {
	const otpData = await otp.verifyOtp(String(data.otp));
	if (!otpData) throw new HttpError(400, "Otp invalid");
	if (String(otpData.purpose) !== "change-password")
		throw new HttpError(400, "Otp purpose invalid");

	const user = await User.findOne({ email: String(otpData.email) }).exec();
	if (!user) {
		throw new HttpError(404, "User not found");
	}

	return {
		changeToken: await changeToken.createChangeToken(String(user._id)),
	};
};

const changePassword = async (data: Record<string, unknown>) => {
	const userId = await changeToken.consumeChangeToken(String(data.changeToken));
	if (!userId) throw new HttpError(400, "Change token invalid or expired");

	const password = bcrypt.hashSync(String(data.password), 10);
	const user = await User.findByIdAndUpdate(userId, { password }).exec();
	if (!user) throw new HttpError(404, "User not found");
};

export default {
	setCookie,
	clearCookie,
	register,
	login,
	resendOtp,
	activationUser,
	verifyOtp,
	changePassword,
};
