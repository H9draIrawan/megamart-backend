import { createHash, randomBytes } from "node:crypto";
import { redisClient } from "../config/redis.js";

const TOKEN_TTL_SECONDS = 300;
const TOKEN_KEY_PREFIX = "change-token:";

const hashToken = (token: string) =>
	createHash("sha256").update(token).digest("hex");

const createChangeToken = async (userId: string): Promise<string> => {
	const token = randomBytes(32).toString("base64url");
	await redisClient.set(`${TOKEN_KEY_PREFIX}${hashToken(token)}`, userId, {
		expiration: { type: "EX", value: TOKEN_TTL_SECONDS },
	});
	return token;
};

const consumeChangeToken = (token: string): Promise<string | null> =>
	redisClient.getDel(`${TOKEN_KEY_PREFIX}${hashToken(token)}`);

export default {
	createChangeToken,
	consumeChangeToken,
};
