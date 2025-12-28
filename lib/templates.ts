import { prisma } from './db';

const TEMPLATES = {
  professional: {
    entryLevel: `Dear Hiring Manager,

I am writing to express my strong interest in the {position} role at {company}. With my background in relevant experience and skills, I believe I would be a valuable addition to your team.

{experience_section}

I am particularly drawn to {company} because of your innovative approach and commitment to excellence. I am confident that my combination of technical skills, problem-solving abilities, and passion for continuous improvement would allow me to contribute effectively to your organization's goals.

I would welcome the opportunity to discuss how my background, skills, and enthusiasm would be beneficial to your team. Thank you for considering my application.

Best regards,
{your_name}
{your_email}
{phone}
{linkedin_url}`,

    senior: `{company} Team,

I'm reaching out about the {position} position at {company}.

Let me be direct: I deliver results.

{experience_section}

What I bring to the table:
- Proven track record of shipping products that matter
- Technical leadership that scales
- Problem-solving that actually solves problems
- Communication that teams respect

I don't just write code. I build solutions that drive business impact.

Let's talk about how I can help {company} win.

{your_name}
{your_email}
{phone}
{linkedin_url}`,

    godChad: `{hiring_manager_name},

I'm applying for {position} at {company}.

{experience_section}

Bottom line: I solve problems. I ship fast. I deliver results.

{company} needs someone who can:
- Hit the ground running
- Make an immediate impact
- Scale with the team
- Own their outcomes

That's me.

I'm not here to waste your time. I'm here to deliver value. Period.

Let's talk.

{your_name}
{your_email}
{phone}
{linkedin_url}`,

    casual: `Hey {company} Team,

Saw the {position} opening and thought this could be a great fit.

{experience_section}

I've always been fascinated by what {company} is doing in this space, and I'd love to contribute to the mission.

I'm all about building things that matter, learning from the best, and having fun while doing it. If that sounds like the vibe you're going for, let's chat.

Happy to hop on a call anytime.

Cheers,
{your_name}
{your_email}
{phone}`
  }
};

const CATEGORY_TEMPLATES = {
  engineering: {
    'entry-level-software-engineer': TEMPLATES.professional.entryLevel,
    'mid-level-software-engineer': TEMPLATES.professional.entryLevel,
    'senior-software-engineer': TEMPLATES.professional.senior,
    'frontend-developer': TEMPLATES.professional.entryLevel,
    'backend-developer': TEMPLATES.professional.entryLevel,
    'fullstack-developer': TEMPLATES.professional.entryLevel,
    'devops-engineer': TEMPLATES.professional.entryLevel,
    'data-engineer': TEMPLATES.professional.entryLevel,
    'ml-engineer': TEMPLATES.professional.entryLevel,
    'mobile-developer': TEMPLATES.professional.entryLevel,
    'qa-engineer': TEMPLATES.professional.entryLevel,
    'technical-lead': TEMPLATES.professional.senior,
  },
  creative: {
    'graphic-designer': TEMPLATES.professional.entryLevel,
    'ui-ux-designer': TEMPLATES.professional.entryLevel,
    'product-designer': TEMPLATES.professional.entryLevel,
    'art-director': TEMPLATES.professional.senior,
    'creative-director': TEMPLATES.professional.senior,
    'video-editor': TEMPLATES.professional.entryLevel,
    'motion-designer': TEMPLATES.professional.entryLevel,
    '3d-artist': TEMPLATES.professional.entryLevel,
    'copywriter': TEMPLATES.professional.entryLevel,
    'content-creator': TEMPLATES.professional.entryLevel,
  },
  marketing: {
    'digital-marketing-manager': TEMPLATES.professional.entryLevel,
    'social-media-manager': TEMPLATES.professional.entryLevel,
    'content-marketing-specialist': TEMPLATES.professional.entryLevel,
    'seo-specialist': TEMPLATES.professional.entryLevel,
    'sales-representative': TEMPLATES.professional.entryLevel,
    'account-executive': TEMPLATES.professional.entryLevel,
    'business-development': TEMPLATES.professional.entryLevel,
    'marketing-analyst': TEMPLATES.professional.entryLevel,
    'brand-manager': TEMPLATES.professional.senior,
    'growth-hacker': TEMPLATES.professional.godChad,
  },
  finance: {
    'financial-analyst': TEMPLATES.professional.entryLevel,
    'accountant': TEMPLATES.professional.entryLevel,
    'business-analyst': TEMPLATES.professional.entryLevel,
    'investment-banking': TEMPLATES.professional.entryLevel,
    'project-manager': TEMPLATES.professional.entryLevel,
    'operations-manager': TEMPLATES.professional.entryLevel,
    'consultant': TEMPLATES.professional.entryLevel,
    'financial-advisor': TEMPLATES.professional.entryLevel,
    'risk-analyst': TEMPLATES.professional.entryLevel,
    'treasury-analyst': TEMPLATES.professional.entryLevel,
  },
  healthcare: {
    'nurse-entry': TEMPLATES.professional.entryLevel,
    'nurse-mid': TEMPLATES.professional.entryLevel,
    'nurse-senior': TEMPLATES.professional.entryLevel,
    'medical-assistant': TEMPLATES.professional.entryLevel,
    'healthcare-administrator': TEMPLATES.professional.entryLevel,
    'pharmacist': TEMPLATES.professional.entryLevel,
    'physical-therapist': TEMPLATES.professional.entryLevel,
    'medical-researcher': TEMPLATES.professional.entryLevel,
    'doctor': TEMPLATES.professional.senior,
    'medical-technologist': TEMPLATES.professional.entryLevel,
  },
  education: {
    'teacher-k12': TEMPLATES.professional.entryLevel,
    'professor': TEMPLATES.professional.senior,
    'teaching-assistant': TEMPLATES.professional.entryLevel,
    'education-coordinator': TEMPLATES.professional.entryLevel,
    'curriculum-developer': TEMPLATES.professional.entryLevel,
    'academic-researcher': TEMPLATES.professional.entryLevel,
    'school-administrator': TEMPLATES.professional.senior,
    'tutor': TEMPLATES.professional.casual,
  },
  customerservice: {
    'csr': TEMPLATES.professional.entryLevel,
    'csm': TEMPLATES.professional.entryLevel,
    'technical-support': TEMPLATES.professional.entryLevel,
    'call-center-agent': TEMPLATES.professional.entryLevel,
    'client-relations': TEMPLATES.professional.entryLevel,
    'support-engineer': TEMPLATES.professional.entryLevel,
  },
  hr: {
    'hr-generalist': TEMPLATES.professional.entryLevel,
    'hr-manager': TEMPLATES.professional.senior,
    'recruiter': TEMPLATES.professional.entryLevel,
    'talent-acquisition': TEMPLATES.professional.entryLevel,
    'hrbp': TEMPLATES.professional.senior,
    'people-ops': TEMPLATES.professional.entryLevel,
  },
  legal: {
    'paralegal': TEMPLATES.professional.entryLevel,
    'legal-assistant': TEMPLATES.professional.entryLevel,
    'corporate-lawyer': TEMPLATES.professional.senior,
    'legal-intern': TEMPLATES.professional.entryLevel,
    'contract-manager': TEMPLATES.professional.entryLevel,
    'compliance-officer': TEMPLATES.professional.entryLevel,
  },
  operations: {
    'operations-manager': TEMPLATES.professional.entryLevel,
    'supply-chain-manager': TEMPLATES.professional.senior,
    'logistics-coordinator': TEMPLATES.professional.entryLevel,
    'warehouse-manager': TEMPLATES.professional.entryLevel,
    'procurement-specialist': TEMPLATES.professional.entryLevel,
    'operations-analyst': TEMPLATES.professional.entryLevel,
  },
  data: {
    'data-analyst': TEMPLATES.professional.entryLevel,
    'data-scientist': TEMPLATES.professional.entryLevel,
    'bi-analyst': TEMPLATES.professional.entryLevel,
    'analytics-manager': TEMPLATES.professional.senior,
    'research-analyst': TEMPLATES.professional.entryLevel,
    'statistician': TEMPLATES.professional.entryLevel,
  },
  product: {
    'product-manager': TEMPLATES.professional.entryLevel,
    'apm': TEMPLATES.professional.entryLevel,
    'senior-pm': TEMPLATES.professional.senior,
    'product-owner': TEMPLATES.professional.entryLevel,
    'pmm': TEMPLATES.professional.entryLevel,
  },
  entrylevel: {
    'software-intern': TEMPLATES.professional.entryLevel,
    'marketing-intern': TEMPLATES.professional.entryLevel,
    'business-intern': TEMPLATES.professional.entryLevel,
    'design-intern': TEMPLATES.professional.entryLevel,
    'data-intern': TEMPLATES.professional.entryLevel,
    'research-intern': TEMPLATES.professional.entryLevel,
    'engineering-intern': TEMPLATES.professional.entryLevel,
    'general-intern': TEMPLATES.professional.entryLevel,
  },
  startup: {
    'startup-founder': TEMPLATES.professional.godChad,
    'early-stage-startup': TEMPLATES.professional.casual,
    'tech-company-casual': TEMPLATES.professional.casual,
    'remote-work': TEMPLATES.professional.casual,
    'crypto-web3': TEMPLATES.professional.godChad,
    'ai-ml-company': TEMPLATES.professional.casual,
    'ecommerce-startup': TEMPLATES.professional.casual,
    'fintech-startup': TEMPLATES.professional.casual,
  },
  chad: {
    'bold-confident': TEMPLATES.professional.godChad,
    'executive-leadership': TEMPLATES.professional.godChad,
    'senior-dev-chad': TEMPLATES.professional.godChad,
    'founder-ceo': TEMPLATES.professional.godChad,
    'i-built-this': TEMPLATES.professional.godChad,
    'results-oriented': TEMPLATES.professional.godChad,
    'direct-punchy': TEMPLATES.professional.godChad,
    'numbers-focused': TEMPLATES.professional.godChad,
  },
};

export const TEMPLATES_BY_CATEGORY = CATEGORY_TEMPLATES;
