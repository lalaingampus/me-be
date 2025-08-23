const { User, Profile } = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Mail = require("../services/mailServer");
const crypto = require("crypto");

exports.register = async (req, res) => {
  try {
    const { name, email, password, tanggalLahir } = req.body;

    // cek user existing
    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      // jika user sudah verified, langsung return error
      if (existingUser.is_verified) {
        return res.status(400).json({ message: "Email sudah terdaftar" });
      }

      // cek cooldown 5 menit untuk resend OTP
      const lastSent = existingUser.otp_sent_at
        ? new Date(existingUser.otp_sent_at).getTime()
        : 0;

      if (Date.now() - lastSent < 5 * 60 * 1000) {
        return res
          .status(429)
          .json({ message: "Tunggu 5 menit sebelum kirim OTP lagi" });
      }
    }

    let user;
    // jika user belum ada → buat baru
    if (!existingUser) {
      const hashedPassword = await bcrypt.hash(password, 10);
      user = await User.create({
        name,
        email,
        password_hash: hashedPassword,
        is_verified: false,
      });

      await Profile.create({
        user_id: user.id,
        tanggalLahir,
      });
    } else {
      user = existingUser; // pakai user lama jika belum verified
    }

    // 🔑 generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000);
    const now = new Date();

    await User.update(
      { otp_code: otp, otp_expires: otpExpires, otp_sent_at: now },
      { where: { email } }
    );

    // HTML email OTP (satu versi untuk semua kasus)
    const mailOptions = {
      from: `"Fiqha" <${process.env.EMAIL_USERNAME || "noreply@fiqha.org"}>`,
      to: email,
      subject: "Kode OTP - Fiqha",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
            <h1 style="color: #e67e22;">Fiqha</h1>
            <h2 style="color: #2c3e50;">Kode OTP Verifikasi</h2>
          </div>
          <div style="padding: 30px; background-color: white;">
            <p>Assalamu'alaikum ${email},</p>
            <p>Berikut adalah kode OTP Anda untuk verifikasi akun:</p>
            <div style="text-align: center; margin: 30px 0;">
              <div style="background-color: #2ecc71; color: white; 
                          padding: 15px 30px; border-radius: 8px; 
                          font-size: 28px; font-weight: bold; 
                          letter-spacing: 5px; display: inline-block;">
                ${otp}
              </div>
            </div>
            <p>Kode ini hanya berlaku selama <b>5 menit</b>. Jangan bagikan kepada siapapun demi keamanan akun Anda.</p>
            <p style="margin-top: 30px;">
              Barakallahu fiikum,<br>
              Tim Fiqha
            </p>
          </div>
        </div>
      `,
    };

    const mailer = new Mail();
    await mailer.transporter.sendMail(mailOptions);

    // buat JWT
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(201).json({
      message: "Registration successful, OTP telah dikirim ke email Anda",
      token,
      otp_sent_at: now,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("register error:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.verifyOtpAfterRegister = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User tidak ditemukan" });

    if (
      String(user.otp_code) !== String(otp) ||
      new Date(user.otp_expires).getTime() < Date.now()
    ) {
      return res
        .status(400)
        .json({ message: "OTP tidak valid atau sudah kadaluarsa" });
    }

    // OTP valid → tandai user sudah verified
    user.is_verified = true;
    user.otp_code = null;
    user.otp_expires = null;
    await user.save();

    res.json({ message: "Akun berhasil diverifikasi, silakan login" });
  } catch (err) {
    console.error("verifyOtpAfterRegister error:", err);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.is_delete) {
      return res.status(403).json({ message: "Akun sudah dinonaktifkan" });
    }

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(400).json({ message: "Invalid password" });

    // if (!user.is_verified) {
    //   return res.status(403).json({ message: "Please verify your email before logging in" });
    // }

    const profile = await Profile.findOne({ where: { user_id: user.id } });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        tanggalLahir: profile ? profile.tanggalLahir : null,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findByPk(decoded.id);
    if (!user) return res.status(400).json({ message: "Invalid token" });

    // user.is_verified = true;
    await user.save();

    res.json({ message: "Email verified" });
  } catch (err) {
    res.status(400).json({ message: "Invalid or expired token" });
  }
};

exports.sendOtpForgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // cari user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    // generate OTP 6 digit
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000);

    // simpan ke DB (update berdasarkan email)
    await User.update(
      { otp_code: otp, otp_expires: otpExpires },
      { where: { email } }
    );

    // ambil ulang user pakai email
    const updatedUser = await User.findOne({
      where: { email },
      attributes: ["id", "email", "otp_code", "otp_expires"],
    });
    console.log("✅ OTP tersimpan:", updatedUser.toJSON());

    // kirim email OTP
    const mailer = new Mail();
    const mailOptions = {
      from: `"Fiqha" <${process.env.EMAIL_USERNAME || "noreply@fiqha.org"}>`,
      to: email,
      subject: "Kode OTP - Fiqha",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
            <h1 style="color: #e67e22;">Fiqha</h1>
            <h2 style="color: #2c3e50;">Kode OTP Verifikasi</h2>
          </div>
          
          <div style="padding: 30px; background-color: white;">
            <p>Assalamu'alaikum ${email},</p>
            <p>Berikut adalah kode OTP Anda untuk verifikasi / reset password:</p>
            
            <div style="text-align: center; margin: 30px 0;">
              <div style="background-color: #2ecc71; color: white; 
                          padding: 15px 30px; border-radius: 8px; 
                          font-size: 28px; font-weight: bold; 
                          letter-spacing: 5px; display: inline-block;">
                ${otp}
              </div>
            </div>
            
            <p>Kode ini hanya berlaku selama <b>5 menit</b>. Jangan bagikan kepada siapapun demi keamanan akun Anda.</p>
            
            <p style="margin-top: 30px;">
              Barakallahu fiikum,<br>
              Tim Fiqha
            </p>
          </div>
          
          <div style="background-color: #f8f9fa; padding: 20px; text-align: center; font-size: 12px; color: #7f8c8d;">
            <p>© 2025 Fiqha. Semua hak dilindungi.</p>
            <p>Email ini dikirim otomatis, mohon tidak membalas email ini.</p>
          </div>
        </div>
      `,
    };

    // kirim email
    let info = await mailer.transporter.sendMail(mailOptions);
    console.log("📧 Email terkirim:", info.messageId);

    res.json({ message: "Kode OTP sudah dikirim ke email Anda." });
  } catch (err) {
    console.error("❌ Gagal kirim email:", err);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

exports.verifyOtpAndResetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User tidak ditemukan" });

    // cek OTP valid & belum expired
    if (
      String(user.otp_code) !== String(otp) ||
      new Date(user.otp_expires).getTime() < Date.now()
    ) {
      return res
        .status(400)
        .json({ message: "OTP tidak valid atau sudah kadaluarsa" });
    }

    // hash password baru
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password_hash = hashedPassword;

    // clear OTP
    user.otp_code = null;
    user.otp_expires = null;
    await user.save();

    res.json({ message: "Password berhasil direset, silakan login kembali." });
  } catch (err) {
    console.error("verifyOtpAndResetPassword error:", err);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};
