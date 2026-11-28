import { verifyToken } from "../utils/token.js";

export function  authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    if(!authHeader)
        return next();

    if(!authHeader.startsWith("Bearer ")){
        return res.status(401).json({error: "starts with Bearer"});
        
    }
    const [_, token]=authHeader.split(" ");
const payload = verifyToken(token);
req.user = payload;
next();

}

export function ensureAuthenticated(req, res, next) {
    if(!req.user || !req.user.id){
        return res.status(401).json({error:"Unauthorized, you must be logged in to shorten a URL"});
    }
    next();
}