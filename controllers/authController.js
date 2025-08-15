const nodemailer = require("nodemailer");
const { User } = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        message: 'Email sudah terdaftar, silakan login atau gunakan email lain.'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      isVerified: false
    });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    // const transporter = nodemailer.createTransport({
    //   host: process.env.SMTP_HOST,
    //   port: process.env.SMTP_PORT,
    //   secure: false,
    //   auth: {
    //     user: process.env.SMTP_USER,
    //     pass: process.env.SMTP_PASS
    //   }
    // });

    const verificationLink = `${process.env.APP_URL}/auth/verify/${token}`;

    // await transporter.sendMail({
    //   from: process.env.SMTP_USER,
    //   to: email,
    //   subject: 'Verify your account',
    //   html: `
    //     <h3>Welcome to FiQha App</h3>
    //     <p>Click the link below to verify your email:</p>
    //     <p><a href="${verificationLink}" style="color: blue;">Verify Email</a></p>
    //     <p>Or copy this link into your browser:</p>
    //     <p>${verificationLink}</p>
    //   `
    // });

    res.json({ message: 'Registration successful, check your email' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.verifyEmail = async (req, res) => {
  const { token } = req.params;
  const user = await User.findOne({ where: { verification_token: token } });
  if (!user) return res.status(400).json({ message: "Invalid token" });

  user.is_verified = true;
  user.verification_token = null;
  await user.save();

  res.json({ message: "Email verified" });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(404).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) return res.status(400).json({ message: "Invalid password" });

//   if (!user.is_verified) return res.status(403).json({ message: "Email not verified" });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.json({ token });
};
