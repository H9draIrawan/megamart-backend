import type { Request, Response } from "express";
import service from "../services/auth.service.js";
import { HttpError } from "../utils/http-error.js";

const register = async (req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.register(value);
		return res
			.status(201)
			.json({ message: "User success login", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const login = async (req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const { sub, email, role } = await service.login(value);
		await service.setCookie(
			res,
			{ sub: sub, email: email, role: role },
			value.rememberMe,
		);

		return res.status(200).json({ message: "User already login" });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const logout = async (req: Request, res: Response) => {
	try {
		await service.clearCookie(res);
		return res.status(200).send({ message: "User already logout" });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const resendOtp = async (req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		await service.resendOtp(value);
		return res.status(200).send({ message: "Otp already send" });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const verifyOtp = async (req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.verifyOtp(value);
		return res.status(200).json({ message: "Otp verified", data: result });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const activationUser = async (req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		const result = await service.activationUser(value);
		return res.status(200).json(result);
	} catch (error) {
		return HttpError.send(res, error);
	}
};

const changePassword = async (req: Request, res: Response) => {
	try {
		const value = res.locals.value;
		await service.changePassword(value);
		return res.status(200).send({ message: "Password changed successfully" });
	} catch (error) {
		return HttpError.send(res, error);
	}
};

export default {
	register,
	login,
	logout,
	resendOtp,
	verifyOtp,
	activationUser,
	changePassword,
};
