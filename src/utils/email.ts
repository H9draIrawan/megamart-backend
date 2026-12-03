import nodemailer from "nodemailer";
import { env } from "../config/env.js";

const transporter = nodemailer.createTransport({
	host: env.smtpHost,
	port: Number(env.smtpPort),
	secure: env.smtpSecure === "true",
	auth: { user: env.smtpUser, pass: env.smtpPass },
});

const sendOtp = async (toEmail: string, otp: string) => {
	await transporter.sendMail({
		from: `"Account Security" <${process.env.SMTP_USER}>`,
		to: toEmail,
		subject: "Your Verification OTP Code",
		text: `Your OTP code is ${otp}. It is valid for 3 minutes. Do not share this code with anyone.`,
		html: `<div style="font-family: Arial, sans-serif; line-height: 1.5;">
            <h2>OTP Verification Code</h2>
            <p>Use the following code to complete your verification:</p>
            <p style="font-size: 28px; font-weight: bold; letter-spacing: 6px; margin: 16px 0;">
            ${otp}
            </p>
            <p>This code is valid for <strong>3 minutes</strong>.</p>
            <p style="color: #666; font-size: 12px;">If you did not request this code, please ignore this email.</p>
        </div>`,
	});
};

export default {
	sendOtp,
};
