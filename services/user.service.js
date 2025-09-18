import { eq } from "drizzle-orm";
import db from "../db/index.js";
import { usersTable } from "../models/user.model.js";
import { hashPasswordWithSalt } from "../utils/hash.js";

const getUserByEmail = async (email) => {
    const [existingUser] = await db
        .select({
            id: usersTable.id,
            firstname: usersTable.firstname,
            lastname: usersTable.lastname,
            email: usersTable.email,
            password: usersTable.password,
            salt: usersTable.salt,
        })
        .from(usersTable)
        .where(eq(usersTable.email, email));

    return existingUser;
};

const createUser = async (firstname, lastname, email, password) => {
    const { salt, password: hashedPassword } = hashPasswordWithSalt(password);

    const [user] = await db
        .insert(usersTable)
        .values({
            firstname,
            lastname,
            email,
            password: hashedPassword,
            salt,
        })
        .returning({ id: usersTable.id });

    return user;
};

export { getUserByEmail, createUser };
