import {db} from "../db/index.js";
import {usersTable} from "../models/usersModel.js";
import {hashPasswordWithSalt} from "../utils/hash.js";


export async function getNewUser(firstName, lastName, email, password){
     const { salt, password: hashedPassword } = hashPasswordWithSalt(password);
     const [user] = await db.insert(usersTable)
     .values({ firstName, lastName, email, salt, password: hashedPassword })
     .returning({ id: usersTable.id });
    return user;

}