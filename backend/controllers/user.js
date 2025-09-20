import { getUsers, saveUsers } from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        msg: "Email and Password are required!",
      });
    }
    //check if user already exists
    const users = getUsers();
    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      return res.status(400).json({
        success: false,
        msg: "User already exists!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    //save user in file
    const newUser = {
      id: Date.now().toString(),
      email,
      password: hashedPassword,
    };
    users.push(newUser);
    saveUsers(users);

    const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET);

    return res
      .status(201)
      .cookie("token", token, {
        maxAge: 1000 * 60 * 60 * 24,
        httpOnly: true,
        secure: true,
        sameSite: "none",
      })
      .json({
        success: true,
        msg: "User registered successfully!",
        user: newUser.id,
      });
  } catch (err) {
    return res.status(500).json({
      success: false,
      msg: err.message || "Internal Server Error!",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        msg: "Email and Password are required!",
      });
    }
    //check if user already exists
    const users = getUsers();
    const user = users.find((user) => user.email === email);

    if (!user) {
      return res.status(400).json({
        success: false,
        msg: "Invaild Email or Password!",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, msg: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);

    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 1000 * 60 * 60 * 24,
        httpOnly: true,
        secure: true,
        sameSite: "none",
      })
      .json({
        success: true,
        msg: "Login successful!",
        user: user.id,
      });
  } catch (err) {
    return res.status(500).json({
      success: false,
      msg: err.message || "Internal Server Error!",
    });
  }
};

export const getUser = (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
};

export const logout = (req, res) => {
  return res
    .status(200)
    .cookie("token", "", {
      maxAge: 0,
      httpOnly: true,
      secure: true,
      sameSite: "none",
    })
    .json({
      success: true,
      msg: "You logged out!",
    });
};
