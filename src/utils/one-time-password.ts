import { randomInt } from "node:crypto";
import { redisClient } from "../config/redis.js";

const OTP_LENGTH = 6;
const OTP_TTL_SECONDS = 180;
const OTP_KEY_PREFIX = "otp:";

const generateOtp = () =>
	String(randomInt(0, 10 ** OTP_LENGTH)).padStart(OTP_LENGTH, "0");

const storeOtp = async (
	otp: string,
	data: Record<string, unknown>,
): Promise<boolean> => {
	await redisClient.set(`${OTP_KEY_PREFIX}${otp}`, JSON.stringify(data), {
		expiration: { type: "EX", value: OTP_TTL_SECONDS },
		condition: "NX",
	});
	return true;
};

const verifyOtp = async (
	otp: string,
): Promise<Record<string, unknown> | null> => {
	const raw = await redisClient.getDel(`${OTP_KEY_PREFIX}${otp}`);
	if (!raw) return null;

	try {
		return JSON.parse(raw);
	} catch {
		return null;
	}
};

export default {
	generateOtp,
	storeOtp,
	verifyOtp,
};
