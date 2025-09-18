import express from "express";
import { nanoid } from "nanoid";
import { z } from "zod";
import { ensureAuthenticated } from "../middlewares/auth.middleware.js";
import {
    deleteCodeByIdAndUserId,
    getCodeByUserId,
    getRedirectURL,
    shortenUrl,
} from "../services/url.service.js";
import { shortenPostRequestBodySchema } from "../validation/request.validation.js";

const router = express.Router();

router.post("/shorten", ensureAuthenticated, async (req, res) => {
    // Validate user inputs
    const validationResult = await shortenPostRequestBodySchema.safeParseAsync(
        req.body,
    );
    if (validationResult.error)
        return res
            .status(400)
            .json({ error: z.treeifyError(validationResult.error) });
    const { url, code } = validationResult.data;

    // Generate shorten URL
    const shortCode = code ?? nanoid(6);
    const result = await shortenUrl(url, shortCode, req.user.id);

    return res.status(201).json({ data: result });
});

router.get("/codes", ensureAuthenticated, async (req, res) => {
    const codes = await getCodeByUserId(req.user.id);

    if (!codes) return res.status(404).json({ error: "There are no codes" });

    return res.json({ data: codes });
});

router.delete("/:id", ensureAuthenticated, async (req, res) => {
    const id = req.params.id;

    try {
        await deleteCodeByIdAndUserId(id, req.user.id);
    } catch (error) {
        return res.status(400).json({ error: "Failed to delete code" });
    }

    return res.status(200).json({ deleted: true });
});

router.get("/:shortcode", async (req, res) => {
    const code = req.params.shortcode;

    // Get shorten URL to redirect
    const result = await getRedirectURL(code);
    if (!result) return res.status(404).json({ error: "Invalid URL" });

    return res.redirect(result.targetUrl);
});

export default router;
