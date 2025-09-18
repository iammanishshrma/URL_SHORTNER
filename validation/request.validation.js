import { z } from "zod";

const signupPostRequestBodySchema = z.object({
    firstname: z.string(),
    lastname: z.string().optional(),
    email: z.email(),
    password: z.string().min(3),
});

const loginPostRequestBodySchema = z.object({
    email: z.email(),
    password: z.string().min(3),
});

const shortenPostRequestBodySchema = z.object({
    url: z.url(),
    shortCode: z.string().optional(),
});

export {
    signupPostRequestBodySchema,
    loginPostRequestBodySchema,
    shortenPostRequestBodySchema,
};
