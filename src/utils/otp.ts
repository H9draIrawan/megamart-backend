import { randomInt } from "node:crypto";
import { redisClient } from "../config/redis.js";

const OTP_LENGTH = 6;
const OTP_TTL_SECONDS = 180;

type OtpData = {
	email: string;
	purpose: string;
};

const generateOtp = () =>
	String(randomInt(0, 10 ** OTP_LENGTH)).padStart(OTP_LENGTH, "0");

const storeOtp = async (otp: string, data: OtpData): Promise<boolean> => {
	const result = await redisClient.set(`otp:${otp}`, JSON.stringify(data), {
		expiration: { type: "EX", value: OTP_TTL_SECONDS },
		condition: "NX",
	});
	return result === "OK";
};

const verifyOtp = async (otp: string): Promise<OtpData | null> => {
	const raw = await redisClient.getDel(`otp:${otp}`);
	if (!raw) return null;

	try {
		return JSON.parse(raw) as OtpData;
	} catch {
		return null;
	}
};

export default {
	generateOtp,
	storeOtp,
	verifyOtp,
};
