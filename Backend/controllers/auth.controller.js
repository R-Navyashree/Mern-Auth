import express from 'express';
import bcryptjs from 'bcryptjs';
import { User } from '../models/User.model.js';
import { generateVerificationCode } from '../Utils/generateVerificationCode.js';
import { sendVerificationEmail } from '../mailtrap/email.js';
import { generateTokenandSetCookie } from '../Utils/generateTokenandSetCookie.js';
import { sendWelcomeemail } from '../mailtrap/email.js';



export const signup = async (req, res) => {
  const { email, password, name } = req.body;

  try {
    if (!email || !password || !name) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);
    const verificationToken = generateVerificationCode();

    const user = new User({
      email,
      password: hashedPassword,
      name,
      verificationToken,
      verificationExpires: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    });

    await user.save();

    // Generate JWT and set cookie
    generateTokenandSetCookie(res, user._id);

    // Send verification email
    await sendVerificationEmail(user.email, verificationToken);

    res.status(201).json({
      success: true,
      message: 'User created successfully. Please check your email for verification.',
      user: {
        ...user._doc,
        password: undefined,
      },
    });
  } catch (error) {
    console.error(`Error during signup: ${error.message}`);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const verifyEmail = async (req, res) => {
	const { code } = req.body;
	try {
		const user = await User.findOne({
			verificationToken: code,
			verificationTokenExpiresAt: { $gt: Date.now() },
		});

		if (!user) {
			return res.status(400).json({ success: false, message: "Invalid or expired verification code" });
		}

		user.isVerified = true;
		user.verificationToken = undefined;
		user.verificationExpires = undefined;
		await user.save();

		await sendWelcomeemail(user.email, user.name);

		res.status(200).json({
			success: true,
			message: "Email verified successfully",
			user: {
				...user._doc,
				password: undefined,
			},
		});
	} catch (error) {
		console.log("error in verifyEmail ", error);
		res.status(500).json({ success: false, message: "Server error" });
	}
};



export const login= async(req,res)=>{
    res.send('Login Page');
}


export const logout= async(req,res)=>{
    res.send('Logout Page');
}