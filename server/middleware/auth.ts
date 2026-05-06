import { Request, Response, NextFunction } from "express";
import { auth } from "../lib/auth";
import { fromNodeHeaders } from "better-auth/node";
// import jwt from "jsonwebtoken";

export const protect = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const session = await auth.api.getSession({
            headers: fromNodeHeaders(req.headers as any)
        })
        if (!session || !session?.user) {
            return res.status(401).json({ message: "Unauthorized User" });
        }
        // const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = session.user.id;
        next();
    } catch (error: any) {
        console.log("Error in session authentication", error)
        res.status(401).json({ message: error.code || error.message })
    }
};