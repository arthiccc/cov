import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { validateCoverLetterInput, sanitizeInput } from '@/lib/validation';
import { requireAuth, canGenerateLetters } from '@/lib/session';

export async function POST(request: NextRequest) {
  try {
    const session = await requireAuth();
    const body = await request.json();

    const sanitizedData = {
      position: sanitizeInput(body.position || ''),
      company: sanitizeInput(body.company || ''),
      experience: sanitizeInput(body.experience || ''),
      skills: sanitizeInput(body.skills || ''),
      yourName: sanitizeInput(body.yourName || ''),
      yourEmail: sanitizeInput(body.yourEmail || ''),
    };

    const validation = validateCoverLetterInput(sanitizedData);

    if (!validation.valid) {
      return NextResponse.json({ 
        error: 'Validation failed',
        details: validation.errors 
      }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.userId }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const letterCountThisMonth = await prisma.coverLetter.count({
      where: {
        userId: session.userId,
        createdAt: {
          gte: new Date(new Date().setDate(1))
        }
      }
    });

    if (!canGenerateLetters(user.tier, letterCountThisMonth)) {
      return NextResponse.json({ 
        error: 'Monthly limit reached',
        message: user.tier === 'BASIC' 
          ? 'Basic tier allows 5 letters per month' 
          : 'Please upgrade your plan',
        tier: user.tier
      }, { status: 403 });
    }

    const templateRecord = await prisma.template.findFirst({
      where: { 
        slug: body.template,
        active: true 
      }
    });

    let templateContent = '';
    
    if (templateRecord) {
      templateContent = templateRecord.content;
    } else {
      templateContent = `Dear Hiring Manager,

I am writing to express my interest in the ${sanitizedData.position} role at ${sanitizedData.company}.

${sanitizedData.experience}

I am confident that my skills and experience make me a strong candidate for this position. I would welcome the opportunity to discuss how I can contribute to your team.

Thank you for your consideration.

Best regards,
${sanitizedData.yourName}`;
    }

    const letter = templateContent
      .replace(/{position}/g, sanitizedData.position)
      .replace(/{company}/g, sanitizedData.company)
      .replace(/{experience_section}/g, sanitizedData.experience)
      .replace(/{skills}/g, sanitizedData.skills)
      .replace(/{your_name}/g, sanitizedData.yourName)
      .replace(/{your_email}/g, sanitizedData.yourEmail)
      .replace(/{company_name}/g, sanitizedData.company)
      .replace(/{category}/g, body.category || 'general')
      .replace(/{tone}/g, body.tone || 'professional');

    const savedLetter = await prisma.coverLetter.create({
      data: {
        userId: session.userId,
        template: body.template || 'default',
        tone: body.tone || 'professional',
        content: letter,
        company: sanitizedData.company,
        position: sanitizedData.position,
        category: body.category || 'general',
      },
    });

    return NextResponse.json({ 
      success: true,
      letter,
      id: savedLetter.id,
      tier: user.tier,
      lettersRemaining: user.tier === 'BASIC' ? 5 - letterCountThisMonth - 1 : null
    });
  } catch (error) {
    console.error('Generation error:', error);
    
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ 
        error: 'Unauthorized - Please login' 
      }, { status: 401 });
    }

    return NextResponse.json({ 
      error: 'Failed to generate cover letter',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await requireAuth();

    const templates = await prisma.template.findMany({
      where: { active: true },
      select: {
        id: true,
        name: true,
        slug: true,
        category: true,
        tone: true,
        description: true
      }
    });

    const user = await prisma.user.findUnique({
      where: { id: session.userId }
    });

    const letterCountThisMonth = await prisma.coverLetter.count({
      where: {
        userId: session.userId,
        createdAt: {
          gte: new Date(new Date().setDate(1))
        }
      }
    });

    return NextResponse.json({
      templates,
      user: {
        id: user?.id,
        email: user?.email,
        name: user?.name,
        tier: user?.tier
      },
      lettersThisMonth: letterCountThisMonth,
      lettersRemaining: user?.tier === 'BASIC' ? Math.max(0, 5 - letterCountThisMonth) : null
    });
  } catch (error) {
    console.error('Get templates error:', error);
    
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ 
        error: 'Unauthorized' 
      }, { status: 401 });
    }

    return NextResponse.json({ 
      error: 'Failed to fetch templates' 
    }, { status: 500 });
  }
}
