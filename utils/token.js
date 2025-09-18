import jwt from "jsonwebtoken";
import { userTokenSchema } from "../validation/token.validation.js";

const JWT_SECRET = process.env.JWT_SECRET;

const createUserToken = async (payload) => {
    const validationResult = await userTokenSchema.safeParseAsync(payload);
    if (validationResult.error) throw new Error(validationResult.error.message);
    const payloadValidatedData = validationResult.data;

    const token = jwt.sign(payloadValidatedData, JWT_SECRET);
    return token;
};

const validateUserToken = async (token) => {
    try {
        const payload = jwt.verify(token, JWT_SECRET);
        return payload;
    } catch (error) {
        return null;
    }
};

export { createUserToken, validateUserToken };
