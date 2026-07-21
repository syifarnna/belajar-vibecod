import { eq } from 'drizzle-orm';
import { db } from '../db';
import { users } from '../db/schema';

export async function registerUser(payload: any) {
  // Pengecekan Duplikasi
  const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.email, payload.email))
    .limit(1);

  if (existingUser.length > 0) {
    throw new Error('email sudah digunakan');
  }

  // Hashing Password menggunakan fungsi bawaan Bun
  const hashedPassword = await Bun.password.hash(payload.password, {
    algorithm: 'bcrypt',
  });

  // Penyimpanan ke database
  await db.insert(users).values({
    name: payload.name,
    email: payload.email,
    password: hashedPassword,
  });

  return { data: 'OK' };
}
