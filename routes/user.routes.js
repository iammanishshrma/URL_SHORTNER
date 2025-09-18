import "dotenv/config";
import express from "express";
import { z } from "zod";
import { createUser, getUserByEmail } from "../services/user.service.js";
import { hashPasswordWithSalt } from "../utils/hash.js";
import { createUserToken } from "../utils/token.js";
import {
    loginPostRequestBodySchema,
    signupPostRequestBodySchema,
} from "../validation/request.validation.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
    // Validate user inputs
    const validationResult = await signupPostRequestBodySchema.safeParseAsync(
        req.body,
    );
    if (validationResult.error) {
        return res
            .status(400)
            .json({ error: z.treeifyError(validationResult.error) });
    }
    const { email, firstname, lastname, password } = validationResult.data;

    // Check existing user
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
        return res
            .status(400)
            .json({ error: `User with email ${email} already exists!` });
    }

    // Creating user
    const user = await createUser(firstname, lastname, email, password);

    return res.status(201).json({ data: { id: user.id } });
});
router.post("/login", async (req, res) => {
    // Validate user inputs
    const validationResult = await loginPostRequestBodySchema.safeParseAsync(
        req.body,
    );
    if (validationResult.error) {
        return res
            .status(400)
            .json({ error: z.treeifyError(validationResult.error) });
    }
    const { email, password } = validationResult.data;

    // Check existing user
    const user = await getUserByEmail(email);
    if (!user) {
        return res
            .status(404)
            .json({ error: `User with email ${email} does not exists!` });
    }

    // Check password
    const { password: hashedPassword } = hashPasswordWithSalt(
        password,
        user.salt,
    );
    if (user.password !== hashedPassword) {
        return res.status(400).json({ error: "Invalid password" });
    }

    // Generate JWT
    const token = await createUserToken({
        id: user.id,
    });

    return res.json({ data: { token } });
});

export default router;
