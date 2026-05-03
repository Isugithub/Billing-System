const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

function mongoIsReady() {
  return require("mongoose").connection.readyState === 1;
}

// Sign Up

exports.signup = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!mongoIsReady()) {
      return res.status(503).json({ msg: "Database not connected yet" });
    }

    const existing = await Admin.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = new Admin({
      email,
      password: hashedPassword
    });

    await newAdmin.save();

    res.json({ msg: "Admin registered successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!mongoIsReady()) {
      return res.status(503).json({ msg: "Database not connected yet" });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ msg: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: admin._id }, "secret", { expiresIn: "1d" });

    return res.json({ token });
  } catch (err) {
    return res.status(500).json({ msg: "Server error" });
  }
};