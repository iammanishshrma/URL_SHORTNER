import { validateUserToken } from "../utils/token.js";
/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 */
const authenticationMiddleware = async (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) return next();

    if (!authHeader.startsWith("Bearer")) {
        return res
            .status(400)
            .json({ error: "Authorization header must start with Bearer" });
    }

    const [_, token] = authHeader.split(" ");
    const payload = await validateUserToken(token);

    req.user = payload;
    next();
};

/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns
 */
const ensureAuthenticated = async (req, res, next) => {
    if (!req.user || !req.user.id)
        return res
            .status(401)
            .json({ error: "You must be logged in to access this resource" });
    next();
};

export { authenticationMiddleware, ensureAuthenticated };
