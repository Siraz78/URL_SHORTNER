import jwt from "jsonwebtoken";
import { tokenValidationSchema } from "../validations/token.validation.js";
const JWT_SECRET = process.env.JWT_SECRET;

export async function generateToken(payload) {
    const validationResult = await tokenValidationSchema.safeParseAsync(payload);
    if(validationResult.error){
        throw new Error(`Invalid payload: ${validationResult.error.format()}`);
    }
    const validatedPayload = validationResult.data;
    const token = jwt.sign(validatedPayload, JWT_SECRET);
    return token;

}

export function verifyToken(token) {
    try{
        const payload = jwt.verify(token, JWT_SECRET);
        return payload;
    } catch (error) {
        throw new Error("Invalid or expired token");
    }
}