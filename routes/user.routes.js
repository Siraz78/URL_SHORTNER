import express from "express";
import { getUserByEmail } from "../services/user.service.js";
import {
  signupPostRequestBodySchema,
  loginPostRequestBodySchema,
} from "../validations/request.validation.js";
import { hashPasswordWithSalt } from "../utils/hash.js";
import { generateToken } from "../utils/token.js";
import { getNewUser } from "../services/newUser.service.js";
import { ensureAuthenticated } from "../middleware/auth.middleware.js";
import { db } from "../db/index.js";
import { usersTable } from "../models/usersModel.js";
import { eq } from "drizzle-orm";

const router = express.Router();

//signup route
router.post("/signup", async (req, res) => {
  try {
    const validationResult = await signupPostRequestBodySchema.safeParseAsync(
      req.body,
    );
    if (validationResult.error) {
      return res.status(400).json({ error: validationResult.error.format() });
    }

    const { firstName, lastName, email, password } = validationResult.data;

    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: `User already exists with email ${email}` });
    }

    const user = await getNewUser(firstName, lastName, email, password);
    const token = await generateToken({ id: user.id });

    res.status(201).json({
      data: `User created successfully`,
      token,
      user: {
        id: user.id,
        firstName,
        lastName: lastName || null,
        email,
      },
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Failed to create user account" });
  }
});

//login route
router.post("/login", async (req, res) => {
  try {
    const validationResult = await loginPostRequestBodySchema.safeParseAsync(
      req.body,
    );
    if (validationResult.error) {
      return res.status(400).json({ error: validationResult.error.format() });
    }
    const { email, password } = validationResult.data;
    const user = await getUserByEmail(email);
    if (!user) {
      return res
        .status(400)
        .json({ error: `User does not exist with email ${email}` });
    }

    const { password: hashedPassword } = hashPasswordWithSalt(
      password,
      user.salt,
    );
    if (user.password !== hashedPassword) {
      return res.status(400).json({ error: `Invalid password` });
    }
    const token = await generateToken({ id: user.id });
    res.status(200).json({
      data: `User logged in successfully`,
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Failed to login" });
  }
});

// Current user profile
router.get("/me", ensureAuthenticated, async (req, res) => {
  try {
    const [user] = await db
      .select({
        id: usersTable.id,
        firstName: usersTable.firstName,
        lastName: usersTable.lastName,
        email: usersTable.email,
        createdAt: usersTable.createdAt,
      })
      .from(usersTable)
      .where(eq(usersTable.id, req.user.id));

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.status(200).json({ user });
  } catch (err) {
    console.error("Get user error:", err);
    return res.status(500).json({ error: "Failed to fetch user profile" });
  }
});

export default router;
