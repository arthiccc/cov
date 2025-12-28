import { cookies } from 'next/headers';

export interface Session {
  userId: string;
  email: string;
  name: string;
  tier: string;
  createdAt: Date;
}

const SESSION_COOKIE_NAME = 'coverletter_session';

export async function createSession(session: Omit<Session, 'createdAt'>) {
  const cookieStore = await cookies();
  const sessionData: Session = {
    ...session,
    createdAt: new Date(),
  };
  
  cookieStore.set(SESSION_COOKIE_NAME, JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, 
    path: '/',
  });
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
  
  if (!sessionCookie) {
    return null;
  }
  
  try {
    const session = JSON.parse(sessionCookie.value);
    return session;
  } catch {
    return null;
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function requireAuth(): Promise<Session> {
  const session = await getSession();
  
  if (!session) {
    throw new Error('Unauthorized');
  }
  
  return session;
}

export function isBasicTier(tier: string): boolean {
  return tier === 'BASIC';
}

export function isProTier(tier: string): boolean {
  return tier === 'PRO';
}

export function isMaxTier(tier: string): boolean {
  return tier === 'MAX';
}

export function canGenerateLetters(tier: string, letterCountThisMonth: number): boolean {
  if (tier === 'BASIC') {
    return letterCountThisMonth < 5;
  }
  return true;
}

export function hasPdfAccess(tier: string): boolean {
  return tier === 'PRO' || tier === 'MAX';
}

export function hasApiAccess(tier: string): boolean {
  return tier === 'MAX';
}

export function hasAiCustomization(tier: string): boolean {
  return tier === 'MAX';
}
