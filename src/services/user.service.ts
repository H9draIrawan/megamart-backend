import User from "../models/user.model.js";
import bcrypt from "bcrypt";

const save = async (
	username: string,
	email: string,
	password: string,
	phone: string,
	address: string,
	role: string,
	avatar: string,
) => {
	const existUser = await User.findOne({
		$or: [
			{
				username: username,
				email: email,
			},
		],
	}).exec();
	if (existUser) {
		throw new Error("User already exist");
	}

	const newUser = await User.create({
		username,
		email,
		password: bcrypt.hashSync(password, 10),
		phone: phone,
		address: address,
		role: role,
		avatar: avatar,
	});

	return {
		id: newUser._id,
		name: newUser.username,
		email: newUser.email,
		phone: newUser.phone,
		address: newUser.address,
		role: newUser.role,
		avatar: newUser.avatar,
	};
};
