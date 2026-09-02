import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
export type TokenPayload = { sub: string; role: "customer" | "admin" };
export const signAccess = (payload: TokenPayload) => jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: "15m" });
export const signRefresh = (payload: TokenPayload) => jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: "30d" });
export const verifyAccess = (token: string) => jwt.verify(token, env.JWT_ACCESS_SECRET) as TokenPayload;
export const verifyRefresh = (token: string) => jwt.verify(token, env.JWT_REFRESH_SECRET) as TokenPayload;
