const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: API untuk autentikasi user
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Registrasi user baru
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - tanggalLahir
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: sts@example.com
 *               password:
 *                 type: string
 *                 example: 123456
 *               tanggalLahir:
 *                 type: string
 *                 format: date
 *                 example: 1990-08-15
 *     responses:
 *       201:
 *         description: Registrasi berhasil, token dan user dikembalikan
 *       400:
 *         description: Email sudah terdaftar
 */
router.post("/register", authController.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: sts@example.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Login berhasil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 token:
 *                   type: string
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     name:
 *                       type: string
 *                     email:
 *                       type: string
 *       400:
 *         description: Email atau password salah
 *       404:
 *         description: User tidak ditemukan
 */
router.post("/login", authController.login);

/**
 * @swagger
 * /auth/verify/{token}:
 *   get:
 *     summary: Verifikasi email user
 *     tags: [Auth]
 *     parameters:
 *       - in: path
 *         name: token
 *         schema:
 *           type: string
 *         required: true
 *         description: Token verifikasi yang dikirim via email
 *     responses:
 *       200:
 *         description: Email berhasil diverifikasi
 *       400:
 *         description: Token tidak valid atau kadaluarsa
 */
router.get("/verify/:token", authController.verifyEmail);

/**
 * @swagger
 * /auth/forgot-password-otp:
 *   post:
 *     summary: Kirim OTP ke email untuk reset password
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: sts@example.com
 *     responses:
 *       200:
 *         description: OTP terkirim ke email
 *       404:
 *         description: User tidak ditemukan
 */
router.post("/forgot-password-otp", authController.sendOtpForgotPassword);

/**
 * @swagger
 * /auth/reset-password-otp:
 *   post:
 *     summary: Reset password menggunakan OTP
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *               - newPassword
 *             properties:
 *               email:
 *                 type: string
 *                 example: sts@example.com
 *               otp:
 *                 type: string
 *                 example: "482193"
 *               newPassword:
 *                 type: string
 *                 example: "passwordBaru123"
 *     responses:
 *       200:
 *         description: Password berhasil direset
 *       400:
 *         description: OTP salah atau expired
 *       404:
 *         description: User tidak ditemukan
 */
router.post("/reset-password-otp", authController.verifyOtpAndResetPassword);

/**
 * @swagger
 * /auth/verify-otp-register:
 *   post:
 *     summary: Verifikasi OTP setelah registrasi
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 example: sts@example.com
 *               otp:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Akun berhasil diverifikasi
 *       400:
 *         description: OTP salah atau expired
 *       404:
 *         description: User tidak ditemukan
 */
router.post("/verify-otp-register", authController.verifyOtpAfterRegister);


module.exports = router;