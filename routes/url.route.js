import express from 'express';
import {shortenPostRequestBodySchema} from '../validations/request.validation.js';
import {urlsTable} from '../models/index.js';
import {db} from '../db/index.js';
import {and,eq,desc} from 'drizzle-orm';
import {ensureAuthenticated} from '../middleware/auth.middleware.js';
import {createShortUrl} from '../services/url.service.js';

const router=express.Router();

router.post('/shorten', ensureAuthenticated, async function (req, res) {
    try {
        const validationResult = await shortenPostRequestBodySchema.safeParseAsync(req.body);
        if (validationResult.error) {
            return res.status(400).json({ error: validationResult.error.issues });
        }

        const { url, code } = validationResult.data;

        const result = await createShortUrl({
            url,
            code,
            userId: req.user.id
        });

        return res.status(201).json(result);
    } catch (err) {
        if (err.code === '23505') {
            return res.status(409).json({ error: "This custom short code is already taken. Please choose another one." });
        }
        console.error("Shorten URL error:", err);
        return res.status(500).json({ error: "Failed to shorten URL" });
    }
});

router.get('/codes', ensureAuthenticated, async function (req, res) {
    try {
        const codes = await db
            .select()
            .from(urlsTable)
            .where(eq(urlsTable.userId, req.user.id))
            .orderBy(desc(urlsTable.createdAt));

        return res.json({ codes });
    } catch (err) {
        console.error("Fetch codes error:", err);
        return res.status(500).json({ error: "Failed to fetch URLs" });
    }
});

router.delete('/:id', ensureAuthenticated, async function (req, res) {
    try {
        const id = req.params.id;
        await db.delete(urlsTable).where(and(eq(urlsTable.id, id), eq(urlsTable.userId, req.user.id)));
        return res.status(200).json({ deleted: true });
    } catch (err) {
        console.error("Delete code error:", err);
        return res.status(500).json({ error: "Failed to delete URL" });
    }
});

router.get('/:shortCode', async function (req, res) {
    try {
        const code = req.params.shortCode;
        const [result] = await db.select({
            targetURL: urlsTable.targetURL,
        }).from(urlsTable).where(
            eq(urlsTable.shortCode, code)
        );
        if (!result) {
            return res.status(404).json({ error: "Invalid short code, URL not found" });
        }

        return res.redirect(result.targetURL);
    } catch (err) {
        console.error("Redirect error:", err);
        return res.status(500).json({ error: "Server error during redirect" });
    }
});

export default router;