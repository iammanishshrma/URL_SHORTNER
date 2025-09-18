import { and, eq } from "drizzle-orm";
import db from "../db/index.js";
import { urlsTable } from "../models/url.model.js";

const shortenUrl = async (url, shortCode, userId) => {
    const [result] = await db
        .insert(urlsTable)
        .values({
            shortCode,
            targetURL: url,
            userId: userId,
        })
        .returning({
            id: urlsTable.id,
            shortCode: urlsTable.shortCode,
            targetUrl: urlsTable.targetURL,
        });

    return result;
};

const getRedirectURL = async (shortCode) => {
    const [result] = await db
        .select({
            targetUrl: urlsTable.targetURL,
        })
        .from(urlsTable)
        .where(eq(urlsTable.shortCode, shortCode));

    return result;
};

const getCodeByUserId = async (userId) => {
    const codes = await db
        .select()
        .from(urlsTable)
        .where(eq(urlsTable.userId, userId));

    return codes;
};

const deleteCodeByIdAndUserId = async (id, userId) => {
    const [result] = await db
        .delete(urlsTable)
        .where(and(eq(urlsTable.id, id), eq(urlsTable.userId, userId)));

    return result;
};

export { getRedirectURL, shortenUrl, getCodeByUserId, deleteCodeByIdAndUserId };
