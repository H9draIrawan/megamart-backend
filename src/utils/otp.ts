import { randomInt } from "node:crypto";
import { redisClient } from "../config/redis.js";

const OTP_LENGTH = 6;
const DEFAULT_OTP_TTL_SECONDS = 180;

const generateOtp = async () => {
	const max = 10 ** OTP_LENGTH;
	const num = randomInt(0, max);
	return String(num).padStart(OTP_LENGTH, "0");
};

const storeOtp = async (
	key: string,
	otp: string,
	ttlSeconds = DEFAULT_OTP_TTL_SECONDS,
) => {
	await redisClient.set(key, otp, {
		expiration: { type: "EX", value: ttlSeconds },
	});
	return otp;
};

const verifyOtp = async (key: string, otp: string) => {
	const storedOtp = await redisClient.get(key);
	if (storedOtp === null || storedOtp !== otp) {
		return false;
	}

	await redisClient.del(key);
	return true;
};

export default {
	generateOtp,
	storeOtp,
	verifyOtp,
};
