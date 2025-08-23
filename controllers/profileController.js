const { Profile, User } = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.getProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    if (req.user.id !== parseInt(userId)) {
      return res
        .status(403)
        .json({ message: "You are not authorized to access this profile" });
    }

    const profile = await Profile.findOne({
      where: { user_id: userId },
      include: {
        model: User,
        attributes: ["name", "email", "pin"],
      },
    });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  const { userId } = req.params;
  const {
    name,
    pin,
    tanggalLahir,
    password,
    keluhan,
    intervalReminder,
    notifHaid,
    notifOvulation,
  } = req.body;

  try {
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (name) {
      user.name = name;
    }

    if (req.body.email) {
      user.email = req.body.email;
    }

    if (pin) {
      if (pin.length !== 5 || isNaN(pin)) {
        return res.status(400).json({ message: "Pin must be 5 digits" });
      }
      user.pin = pin;
    }

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      user.password_hash = hashedPassword;
    }

    await user.save();

    const profile = await Profile.findOne({ where: { user_id: userId } });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    if (tanggalLahir) {
      profile.tanggalLahir = tanggalLahir;
    }

    if (keluhan) {
      profile.keluhan = keluhan;
    }

    if (notifHaid) {
      profile.notifHaid = notifHaid;
    }

    if (notifOvulation) {
      profile.notifOvulation = notifOvulation;
    }

    if (intervalReminder) {
      // Validasi biar cuma 10, 15, 20 yang boleh
      const allowedIntervals = [10, 15, 20];
      if (!allowedIntervals.includes(Number(intervalReminder))) {
        return res
          .status(400)
          .json({ message: "Interval reminder harus 10, 15, atau 20 menit" });
      }
      profile.intervalReminder = intervalReminder;
    }

    await profile.save();

    res.json({
      message: "Profile updated successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        pin: user.pin,
      },
      profile: {
        tanggalLahir: profile ? profile.tanggalLahir : null,
        keluhan: profile ? profile.keluhan : null,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// exports.deleteProfile = async (req, res) => {
//   try {
//     const { userId } = req.params;

//     if (!req.user) {
//       return res.status(401).json({ message: "User not authenticated" });
//     }

//     if (req.user.id !== parseInt(userId)) {
//       return res.status(403).json({ message: "You are not authorized to delete this profile" });
//     }

//     const profile = await Profile.findOne({ where: { user_id: userId } });

//     if (!profile) {
//       return res.status(404).json({ message: "Profile not found" });
//     }

//     // Soft delete
//     profile.is_deleted = true;
//     profile.deleted_by = req.user.id;
//     await profile.save();

//     res.json({ message: "Profile deleted successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };

exports.deleteProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const { keluhan } = req.body; // ambil keluhan dari request body

    if (!req.user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    if (req.user.id !== parseInt(userId)) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this profile" });
    }

    // Cari user
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Soft delete user
    user.is_deleted = true;
    user.deleted_by = req.user.id;
    await user.save();

    // Cari profile user
    const profile = await Profile.findOne({ where: { user_id: userId } });
    if (profile) {
      if (keluhan) {
        profile.keluhan = keluhan; // simpan keluhan dari input user
        await profile.save();
      }
    }

    res.json({
      message: "User deleted successfully",
      keluhan: profile ? profile.keluhan : null,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
