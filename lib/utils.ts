import bcrypt from "bcryptjs";

export { cn } from "cn";

export async function hashPassword(password: string) {
  return await bcrypt.hash(password, 12);
}

export async function verifyPassword(data: {
  password: string;
  hash: string;
}): Promise<boolean> {
  return await bcrypt.compare(data.password, data.hash);
}
