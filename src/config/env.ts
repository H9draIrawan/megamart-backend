import "dotenv/config";

const getEnv = (key: string, defaultValue?: undefined): string => {
	const value = process.env[key]?.trim();
	if (value) return value;
	if (defaultValue !== undefined) return defaultValue;

	throw new Error(`Missing required environment variable: ${key}`);
};

export const env = {
	apiUrl: getEnv("API_URL"),
	port: getEnv("PORT"),
	corsOrigin: getEnv("CORS_ORIGIN"),
	jwtSecret: getEnv("JWT_SECRET"),
	DatabaseUrl: getEnv("DATABASE_URL"),
	RedisUrl: getEnv("REDIS_URL"),
	merchantId: getEnv("MERCHANT_ID"),
	serverKey: getEnv("SERVER_KEY"),
	clientKey: getEnv("CLIENT_KEY"),
	nodeEnv: getEnv("NODE_ENV"),
	smtpHost: getEnv("SMTP_HOST"),
	smtpPort: getEnv("SMTP_PORT"),
	smtpSecure: getEnv("SMTP_SECURE"),
	smtpUser: getEnv("SMTP_USER"),
	smtpPass: getEnv("SMTP_PASS"),
};
