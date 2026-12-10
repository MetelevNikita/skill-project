import { createHash, randomBytes } from "crypto";
import { logger } from "../logger/logger";

export function createHashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");

  const hash = createHash("sha256")
    .update(salt + password)
    .digest("hex");

  return `${salt}:${hash}`;
}

export function virifyPassword(hashPassword: any, password: string) {
  const [salt, hash] = hashPassword.split(":");

  if (!salt || !hash) {
    logger("error", "Do not parse your password");
    return false;
  }

  const hashToVerify = createHash("sha256")
    .update(salt + password)
    .digest("hex");

  logger("info", `start check password`);

  const checPassword = hash === hashToVerify;
  logger("check", checPassword);

  if (checPassword) {
    logger("log", "Password approve");
    return true;
  } else {
    logger("error", "Password isnt correct");
    return false;
  }
}
