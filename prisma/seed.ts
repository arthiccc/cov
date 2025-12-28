import { PrismaClient } from '@prisma/client';
import { TEMPLATES_BY_CATEGORY } from '@/lib/templates';

const prisma = new PrismaClient();

const CATEGORIES = [
  {
    id: 'engineering',
    name: 'Engineering & Tech',
    templates: [
      { name: 'Entry-Level Software Engineer', slug: 'entry-level-software-engineer', tone: 'professional', description: 'For fresh graduates' },
      { name: 'Mid-Level Software Engineer', slug: 'mid-level-software-engineer', tone: 'professional', description: '2-5 years experience' },
      { name: 'Senior Software Engineer', slug: 'senior-software-engineer', tone: 'professional', description: '5+ years experience' },
      { name: 'Frontend Developer', slug: 'frontend-developer', tone: 'professional', description: 'React, Vue, Angular' },
      { name: 'Backend Developer', slug: 'backend-developer', tone: 'professional', description: 'Node.js, Python, Java' },
      { name: 'Full-Stack Developer', slug: 'fullstack-developer', tone: 'professional', description: 'Both frontend & backend' },
      { name: 'DevOps Engineer', slug: 'devops-engineer', tone: 'professional', description: 'CI/CD, AWS, Docker' },
      { name: 'Data Engineer', slug: 'data-engineer', tone: 'professional', description: 'ETL, pipelines, databases' },
      { name: 'Machine Learning Engineer', slug: 'ml-engineer', tone: 'professional', description: 'AI/ML models' },
      { name: 'Mobile Developer', slug: 'mobile-developer', tone: 'professional', description: 'iOS or Android' },
      { name: 'QA Engineer', slug: 'qa-engineer', tone: 'professional', description: 'Testing & quality assurance' },
      { name: 'Technical Lead', slug: 'technical-lead', tone: 'professional', description: 'Leadership role' }
    ]
  },
  {
    id: 'creative',
    name: 'Creative & Design',
    templates: [
      { name: 'Graphic Designer', slug: 'graphic-designer', tone: 'professional', description: 'Visual design' },
      { name: 'UI/UX Designer', slug: 'ui-ux-designer', tone: 'professional', description: 'User experience design' },
      { name: 'Product Designer', slug: 'product-designer', tone: 'professional', description: 'Product design' },
      { name: 'Art Director', slug: 'art-director', tone: 'professional', description: 'Creative leadership' },
      { name: 'Creative Director', slug: 'creative-director', tone: 'professional', description: 'Senior creative role' },
      { name: 'Video Editor', slug: 'video-editor', tone: 'professional', description: 'Video production' },
      { name: 'Motion Designer', slug: 'motion-designer', tone: 'professional', description: 'Animation' },
      { name: '3D Artist', slug: '3d-artist', tone: 'professional', description: '3D modeling' },
      { name: 'Copywriter', slug: 'copywriter', tone: 'professional', description: 'Writing & copy' },
      { name: 'Content Creator', slug: 'content-creator', tone: 'professional', description: 'Digital content' }
    ]
  },
  {
    id: 'marketing',
    name: 'Marketing & Sales',
    templates: [
      { name: 'Digital Marketing Manager', slug: 'digital-marketing-manager', tone: 'professional', description: 'Digital channels' },
      { name: 'Social Media Manager', slug: 'social-media-manager', tone: 'professional', description: 'Social platforms' },
      { name: 'Content Marketing Specialist', slug: 'content-marketing-specialist', tone: 'professional', description: 'Content strategy' },
      { name: 'SEO Specialist', slug: 'seo-specialist', tone: 'professional', description: 'Search optimization' },
      { name: 'Sales Representative', slug: 'sales-representative', tone: 'professional', description: 'Direct sales' },
      { name: 'Account Executive', slug: 'account-executive', tone: 'professional', description: 'Client management' },
      { name: 'Business Development', slug: 'business-development', tone: 'professional', description: 'Partnerships' },
      { name: 'Marketing Analyst', slug: 'marketing-analyst', tone: 'professional', description: 'Data-driven marketing' },
      { name: 'Brand Manager', slug: 'brand-manager', tone: 'professional', description: 'Brand strategy' },
      { name: 'Growth Hacker', slug: 'growth-hacker', tone: 'professional', description: 'Rapid growth' }
    ]
  },
  {
    id: 'finance',
    name: 'Finance & Business',
    templates: [
      { name: 'Financial Analyst', slug: 'financial-analyst', tone: 'professional', description: 'Financial analysis' },
      { name: 'Accountant', slug: 'accountant', tone: 'professional', description: 'Accounting' },
      { name: 'Business Analyst', slug: 'business-analyst', tone: 'professional', description: 'Business analysis' },
      { name: 'Investment Banking', slug: 'investment-banking', tone: 'professional', description: 'Investment roles' },
      { name: 'Project Manager', slug: 'project-manager', tone: 'professional', description: 'Project management' },
      { name: 'Operations Manager', slug: 'operations-manager', tone: 'professional', description: 'Operations' },
      { name: 'Consultant', slug: 'consultant', tone: 'professional', description: 'Consulting' },
      { name: 'Financial Advisor', slug: 'financial-advisor', tone: 'professional', description: 'Financial planning' },
      { name: 'Risk Analyst', slug: 'risk-analyst', tone: 'professional', description: 'Risk management' },
      { name: 'Treasury Analyst', slug: 'treasury-analyst', tone: 'professional', description: 'Treasury management' }
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Medical',
    templates: [
      { name: 'Nurse - Entry Level', slug: 'nurse-entry', tone: 'professional', description: 'New nurse' },
      { name: 'Nurse - Mid Level', slug: 'nurse-mid', tone: 'professional', description: '2-5 years' },
      { name: 'Nurse - Senior', slug: 'nurse-senior', tone: 'professional', description: '5+ years' },
      { name: 'Medical Assistant', slug: 'medical-assistant', tone: 'professional', description: 'Medical support' },
      { name: 'Healthcare Administrator', slug: 'healthcare-administrator', tone: 'professional', description: 'Healthcare management' },
      { name: 'Pharmacist', slug: 'pharmacist', tone: 'professional', description: 'Pharmacy' },
      { name: 'Physical Therapist', slug: 'physical-therapist', tone: 'professional', description: 'Therapy' },
      { name: 'Medical Researcher', slug: 'medical-researcher', tone: 'professional', description: 'Research' },
      { name: 'Doctor/Physician', slug: 'doctor', tone: 'professional', description: 'Medical doctor' },
      { name: 'Medical Technologist', slug: 'medical-technologist', tone: 'professional', description: 'Medical technology' }
    ]
  },
  {
    id: 'education',
    name: 'Education & Teaching',
    templates: [
      { name: 'Teacher K-12', slug: 'teacher-k12', tone: 'professional', description: 'School teacher' },
      { name: 'Professor/Academic', slug: 'professor', tone: 'professional', description: 'University level' },
      { name: 'Teaching Assistant', slug: 'teaching-assistant', tone: 'professional', description: 'TA role' },
      { name: 'Education Coordinator', slug: 'education-coordinator', tone: 'professional', description: 'Education admin' },
      { name: 'Curriculum Developer', slug: 'curriculum-developer', tone: 'professional', description: 'Curriculum design' },
      { name: 'Academic Researcher', slug: 'academic-researcher', tone: 'professional', description: 'Research role' },
      { name: 'School Administrator', slug: 'school-administrator', tone: 'professional', description: 'School management' },
      { name: 'Tutor', slug: 'tutor', tone: 'casual', description: 'Private tutoring' }
    ]
  },
  {
    id: 'customerservice',
    name: 'Customer Service',
    templates: [
      { name: 'Customer Service Representative', slug: 'csr', tone: 'professional', description: 'Frontline support' },
      { name: 'Customer Success Manager', slug: 'csm', tone: 'professional', description: 'Customer success' },
      { name: 'Technical Support', slug: 'technical-support', tone: 'professional', description: 'Tech support' },
      { name: 'Call Center Agent', slug: 'call-center-agent', tone: 'professional', description: 'Call center' },
      { name: 'Client Relations', slug: 'client-relations', tone: 'professional', description: 'Client management' },
      { name: 'Support Engineer', slug: 'support-engineer', tone: 'professional', description: 'Engineering support' }
    ]
  },
  {
    id: 'hr',
    name: 'Human Resources',
    templates: [
      { name: 'HR Generalist', slug: 'hr-generalist', tone: 'professional', description: 'General HR' },
      { name: 'HR Manager', slug: 'hr-manager', tone: 'professional', description: 'HR management' },
      { name: 'Recruiter', slug: 'recruiter', tone: 'professional', description: 'Talent acquisition' },
      { name: 'Talent Acquisition', slug: 'talent-acquisition', tone: 'professional', description: 'Recruiting lead' },
      { name: 'HR Business Partner', slug: 'hrbp', tone: 'professional', description: 'Strategic HR' },
      { name: 'People Operations', slug: 'people-ops', tone: 'professional', description: 'People ops' }
    ]
  },
  {
    id: 'legal',
    name: 'Legal',
    templates: [
      { name: 'Paralegal', slug: 'paralegal', tone: 'professional', description: 'Legal support' },
      { name: 'Legal Assistant', slug: 'legal-assistant', tone: 'professional', description: 'Legal admin' },
      { name: 'Corporate Lawyer', slug: 'corporate-lawyer', tone: 'professional', description: 'Corporate law' },
      { name: 'Legal Intern', slug: 'legal-intern', tone: 'professional', description: 'Internship' },
      { name: 'Contract Manager', slug: 'contract-manager', tone: 'professional', description: 'Contract management' },
      { name: 'Compliance Officer', slug: 'compliance-officer', tone: 'professional', description: 'Compliance' }
    ]
  },
  {
    id: 'operations',
    name: 'Operations & Logistics',
    templates: [
      { name: 'Operations Manager', slug: 'operations-manager', tone: 'professional', description: 'Operations' },
      { name: 'Supply Chain Manager', slug: 'supply-chain-manager', tone: 'professional', description: 'Supply chain' },
      { name: 'Logistics Coordinator', slug: 'logistics-coordinator', tone: 'professional', description: 'Logistics' },
      { name: 'Warehouse Manager', slug: 'warehouse-manager', tone: 'professional', description: 'Warehouse' },
      { name: 'Procurement Specialist', slug: 'procurement-specialist', tone: 'professional', description: 'Purchasing' },
      { name: 'Operations Analyst', slug: 'operations-analyst', tone: 'professional', description: 'Operations analysis' }
    ]
  },
  {
    id: 'data',
    name: 'Data & Analytics',
    templates: [
      { name: 'Data Analyst', slug: 'data-analyst', tone: 'professional', description: 'Data analysis' },
      { name: 'Data Scientist', slug: 'data-scientist', tone: 'professional', description: 'Machine learning & data' },
      { name: 'Business Intelligence Analyst', slug: 'bi-analyst', tone: 'professional', description: 'BI & reporting' },
      { name: 'Analytics Manager', slug: 'analytics-manager', tone: 'professional', description: 'Analytics lead' },
      { name: 'Research Analyst', slug: 'research-analyst', tone: 'professional', description: 'Research & analysis' },
      { name: 'Statistician', slug: 'statistician', tone: 'professional', description: 'Statistics' }
    ]
  },
  {
    id: 'product',
    name: 'Product Management',
    templates: [
      { name: 'Product Manager', slug: 'product-manager', tone: 'professional', description: 'Product ownership' },
      { name: 'Associate Product Manager', slug: 'apm', tone: 'professional', description: 'Entry-level PM' },
      { name: 'Senior Product Manager', slug: 'senior-pm', tone: 'professional', description: 'Senior PM' },
      { name: 'Product Owner', slug: 'product-owner', tone: 'professional', description: 'Agile product owner' },
      { name: 'Product Marketing Manager', slug: 'pmm', tone: 'professional', description: 'Product marketing' }
    ]
  },
  {
    id: 'entrylevel',
    name: 'Entry-Level & Internships',
    templates: [
      { name: 'Software Intern', slug: 'software-intern', tone: 'casual', description: 'Tech internship' },
      { name: 'Marketing Intern', slug: 'marketing-intern', tone: 'casual', description: 'Marketing internship' },
      { name: 'Business Intern', slug: 'business-intern', tone: 'casual', description: 'Business internship' },
      { name: 'Design Intern', slug: 'design-intern', tone: 'casual', description: 'Design internship' },
      { name: 'Data Intern', slug: 'data-intern', tone: 'casual', description: 'Data internship' },
      { name: 'Research Intern', slug: 'research-intern', tone: 'casual', description: 'Research internship' },
      { name: 'Engineering Intern', slug: 'engineering-intern', tone: 'casual', description: 'Engineering internship' },
      { name: 'General Internship', slug: 'general-intern', tone: 'casual', description: 'Any internship' }
    ]
  },
  {
    id: 'startup',
    name: 'Startup/Casual Mode',
    templates: [
      { name: 'Startup Founder', slug: 'startup-founder', tone: 'casual', description: 'Founder applying to join' },
      { name: 'Early-Stage Startup', slug: 'early-stage-startup', tone: 'casual', description: 'Startup employee' },
      { name: 'Tech Company Casual', slug: 'tech-company-casual', tone: 'casual', description: 'Modern tech' },
      { name: 'Remote Work', slug: 'remote-work', tone: 'casual', description: 'Remote position' },
      { name: 'Crypto/Web3', slug: 'crypto-web3', tone: 'casual', description: 'Blockchain role' },
      { name: 'AI/ML Company', slug: 'ai-ml-company', tone: 'casual', description: 'AI company' },
      { name: 'E-commerce Startup', slug: 'ecommerce-startup', tone: 'casual', description: 'E-commerce role' },
      { name: 'Fintech Startup', slug: 'fintech-startup', tone: 'casual', description: 'Fintech role' }
    ]
  },
  {
    id: 'chad',
    name: 'God-Chad Mode',
    templates: [
      { name: 'Bold & Confident', slug: 'bold-confident', tone: 'chad', description: 'General confidence' },
      { name: 'Executive Leadership', slug: 'executive-leadership', tone: 'chad', description: 'C-level role' },
      { name: 'Senior Developer', slug: 'senior-dev-chad', tone: 'chad', description: 'Senior dev confidence' },
      { name: 'Founder/CEO', slug: 'founder-ceo', tone: 'chad', description: 'Leadership' },
      { name: '"I Built X"', slug: 'i-built-this', tone: 'chad', description: 'Builder mindset' },
      { name: 'Results-Oriented', slug: 'results-oriented', tone: 'chad', description: 'Focus on results' },
      { name: 'Direct & Punchy', slug: 'direct-punchy', tone: 'chad', description: 'No fluff' },
      { name: '"Let\'s Talk Numbers"', slug: 'numbers-focused', tone: 'chad', description: 'Data-driven' }
    ]
  }
];

async function main() {
  console.log('🌱 Seeding cover letter templates...\n');

  for (const category of CATEGORIES) {
    console.log(`📁 Category: ${category.name}`);
    
    for (const template of category.templates) {
      const templateContent = TEMPLATES_BY_CATEGORY[category.id]?.[template.slug];
      
      if (!templateContent) {
        console.warn(`  ⚠️  No template content for ${template.slug}`);
        continue;
      }

      try {
        await prisma.template.create({
          data: {
            name: template.name,
            slug: template.slug,
            category: category.id,
            description: template.description,
            content: templateContent,
            tone: template.tone,
            active: true
          }
        });
        console.log(`  ✅ ${template.name}`);
      } catch (error) {
        if ((error as any).code === 'P2002') {
          console.log(`  ⏭️  Skipped (already exists): ${template.name}`);
        } else {
          console.error(`  ❌ Error creating ${template.name}:`, error);
        }
      }
    }
  }

  const totalTemplates = CATEGORIES.reduce((acc, cat) => acc + cat.templates.length, 0);
  const activeTemplates = await prisma.template.count({ where: { active: true } });

  console.log(`\n✨ Seeding complete!`);
  console.log(`📊 Total templates: ${totalTemplates}`);
  console.log(`📊 Active in DB: ${activeTemplates}`);
  console.log(`\n🚀 Ready to generate cover letters!\n`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seeding failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
