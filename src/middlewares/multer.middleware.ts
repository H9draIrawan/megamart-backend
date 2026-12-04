import type { Request } from "express";
import type { FileFilterCallback } from "multer";
import multer from "multer";
import path from "path";

type UploadFile = Express.Multer.File;
type StorageCallback = (error: Error | null, value: string) => void;

const storage = multer.diskStorage({
	destination: (_req: Request, file: UploadFile, cb: StorageCallback) => {
		const folderByField: Record<string, string> = {
			avatar: "avatar",
			product: "product",
		};
		const folder = folderByField[file.fieldname];
		if (!folder) {
			return cb(new Error("Field upload not valid"), "");
		}
		cb(null, path.resolve(process.cwd(), "public/uploads", folder));
	},
	filename: (_req: Request, file: UploadFile, cb: StorageCallback) => {
		const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
		const ext = path.extname(file.originalname);
		cb(null, file.fieldname + "-" + uniqueSuffix + ext);
	},
});

const fileFilter = (
	_req: Request,
	file: UploadFile,
	cb: FileFilterCallback,
) => {
	const allowedExtensions = new Set([".jpeg", ".jpg", ".png", ".webp"]);
	const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
	const extName = allowedExtensions.has(
		path.extname(file.originalname).toLowerCase(),
	);
	const mimeType = allowedMimeTypes.has(file.mimetype);

	if (extName && mimeType) {
		return cb(null, true);
	} else {
		cb(new Error("Only file image (JPG, PNG, WEBP) is allowed!"));
	}
};

const upload = multer({
	storage: storage,
	fileFilter: fileFilter,
	limits: { fileSize: 10 * 1024 * 1024 },
});

export default upload;
