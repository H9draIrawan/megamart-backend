import type { Response } from "express";

export class HttpError extends Error {
	constructor(
		public readonly statusCode: number,
		message: string,
	) {
		super(message);
	}

	static send(res: Response, error: unknown): Response {
		console.error(error);

		const err = error as {
			statusCode?: number;
			status?: number;
			message?: string;
		};
		const status = err?.statusCode ?? err?.status ?? 500;
		const message = err?.message || "Internal server error";

		return res.status(status).json({ code: status, message });
	}
}
