import type { Request, Response, NextFunction } from 'express';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { eq } from 'drizzle-orm';
import { adminAuth } from '../lib/firebase-admin.ts';
import { db } from '../db/index.ts';
import { users } from '../db/schema.ts';

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
  dbUser?: {
    id: number;
    uid: string;
    email: string;
    displayName: string;
    role: string;
  };
}

const DEFAULT_ADMIN_EMAILS = new Set(['javedazhar49@gmail.com']);

export async function syncFirebaseUser(decoded: DecodedIdToken) {
  const email = (decoded.email ?? '').toLowerCase();
  const displayName = decoded.name || (email ? email.split('@')[0] : 'Member');

  const existing = await db
    .select()
    .from(users)
    .where(eq(users.uid, decoded.uid))
    .limit(1);

  if (existing.length > 0) {
    return existing[0];
  }

  const initialRole = DEFAULT_ADMIN_EMAILS.has(email) ? 'super_admin' : 'reader';
  const inserted = await db
    .insert(users)
    .values({
      uid: decoded.uid,
      email: email || `${decoded.uid}@unknown.local`,
      displayName,
      role: initialRole,
    })
    .onConflictDoUpdate({
      target: users.uid,
      set: {
        email: email || `${decoded.uid}@unknown.local`,
        displayName,
      },
    })
    .returning();

  return inserted[0];
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: Missing token' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Unauthorized: Empty token' });
    return;
  }

  try {
    const decoded = await adminAuth.verifyIdToken(token);
    req.user = decoded;
    req.dbUser = await syncFirebaseUser(decoded);
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    res.status(401).json({ error: 'Unauthorized: Invalid token' });
  }
};

export const requireStaffRole = (
  allowedRoles: string[] = ['super_admin', 'admin', 'editor', 'author', 'reviewer'],
) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.dbUser || !allowedRoles.includes(req.dbUser.role)) {
      res.status(403).json({
        error: 'Forbidden: Editorial or administrator role required.',
      });
      return;
    }
    next();
  };
};
