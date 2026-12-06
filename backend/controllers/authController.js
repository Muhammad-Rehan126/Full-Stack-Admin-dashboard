import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import ForceUser from "../models/ForceUser.js";

// @desc    Register user with selected force & post
// @route   POST /api/auth/register
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, force, targetPost } = req.body;

    const existingUser = await ForceUser.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await ForceUser.create({
      name,
      email,
      password: hashedPassword,
      force: force || "army",
      targetPost,
    });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "pakforces_secret_2026",
      { expiresIn: "7d" }
    );

    res.status(201).json({
      token,
      user: {
        name: user.name,
        email: user.email,
        force: user.force,
        targetPost: user.targetPost,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user & update active force/post if selected
// @route   POST /api/auth/login
export const loginUser = async (req, res, next) => {
  try {
    const { email, password, force, targetPost } = req.body;

    const user = await ForceUser.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "Cadet account not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    if (force) user.force = force;
    if (targetPost) user.targetPost = targetPost;
    await user.save();

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "pakforces_secret_2026",
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        name: user.name,
        email: user.email,
        force: user.force,
        targetPost: user.targetPost,
      },
    });
  } catch (error) {
    next(error);
  }
};