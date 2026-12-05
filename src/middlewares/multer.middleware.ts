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
	const mimeTypeByExtension: Record<string, string> = {
		".jpeg": "image/jpeg",
		".jpg": "image/jpeg",
		".png": "image/png",
		".webp": "image/webp",
	};
	const extension = path.extname(file.originalname).toLowerCase();
	const isValidField = ["avatar", "product"].includes(file.fieldname);
	const isValidImage = mimeTypeByExtension[extension] === file.mimetype;

	if (!isValidField) {
		return cb(new Error("Field upload not valid"));
	}
	if (!isValidImage) {
		return cb(new Error("Only valid JPG, PNG, or WEBP images are allowed!"));
	}
	return cb(null, true);
};

const upload = multer({
	storage: storage,
	fileFilter: fileFilter,
	limits: { fileSize: 10 * 1024 * 1024 },
});

export default upload;
