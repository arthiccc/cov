import { NextRequest } from 'next/server';

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}

export function getRateLimitKey(request: NextRequest): string {
  const ip = request.headers.get('x-forwarded-for') || 
             request.headers.get('x-real-ip') || 
             'unknown';
  
  return `rate_limit:${ip}`;
}

export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .trim();
}

export function formatCurrency(amount: number, currency: string = 'IDR'): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function validateCoverLetterInput(data: {
  position?: string;
  company?: string;
  yourName?: string;
  yourEmail?: string;
  experience?: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  let valid = true;

  if (!data.position || data.position.trim().length < 2) {
    errors.position = 'Position is required';
    valid = false;
  }

  if (!data.company || data.company.trim().length < 2) {
    errors.company = 'Company name is required';
    valid = false;
  }

  if (!data.yourName || data.yourName.trim().length < 2) {
    errors.yourName = 'Your name is required';
    valid = false;
  }

  if (!data.yourEmail || !validateEmail(data.yourEmail)) {
    errors.yourEmail = 'Valid email is required';
    valid = false;
  }

  if (!data.experience || data.experience.trim().length < 50) {
    errors.experience = 'Please provide more details about your experience (min 50 characters)';
    valid = false;
  }

  return { valid, errors };
}
