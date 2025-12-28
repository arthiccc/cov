import { createMcpHandler } from '@vercel/mcp-adapter';
import { prisma } from '@/lib/db';
import { z } from 'zod';

export const mcpHandler = createMcpHandler(
  (server) => {
    
    server.tool(
      'create_template',
      'Create a new cover letter template in database',
      {
        name: z.string().describe('Template name'),
        slug: z.string().describe('URL-friendly slug'),
        category: z.string().describe('Category (engineering, creative, marketing, etc.)'),
        description: z.string().optional().describe('Template description'),
        content: z.string().describe('Template content with placeholders'),
        tone: z.string().describe('Tone: professional, casual, or chad')
      },
      async ({ name, slug, category, description, content, tone }) => {
        try {
          const template = await prisma.template.create({
            data: {
              name,
              slug,
              category,
              description,
              content,
              tone,
              active: true
            }
          });
          
          return {
            content: [{ 
              type: 'text', 
              text: `Template created successfully!\n\nID: ${template.id}\nName: ${template.name}\nSlug: ${template.slug}\nCategory: ${template.category}` 
            }]
          };
        } catch (error) {
          return {
            content: [{ 
              type: 'text', 
              text: `Error creating template: ${error instanceof Error ? error.message : 'Unknown error'}` 
            }]
          };
        }
      }
    );

    server.tool(
      'list_templates',
      'List all cover letter templates',
      {
        category: z.string().optional().describe('Filter by category')
      },
      async ({ category }) => {
        const templates = await prisma.template.findMany({
          where: category ? { category } : {},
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

        return {
          content: [{ 
            type: 'text', 
            text: JSON.stringify(templates, null, 2) 
          }]
        };
      }
    );

    server.tool(
      'create_category_templates',
      'Create multiple templates for a category at once',
      {
        category: z.string().describe('Category name'),
        templates: z.array(z.object({
          name: z.string(),
          slug: z.string(),
          description: z.string().optional(),
          content: z.string(),
          tone: z.string()
        })).describe('Array of templates to create')
      },
      async ({ category, templates }) => {
        const results = [];
        
        for (const template of templates) {
          try {
            const created = await prisma.template.create({
              data: {
                ...template,
                category,
                active: true
              }
            });
            results.push({ success: true, id: created.id, name: created.name });
          } catch (error) {
            results.push({ 
              success: false, 
              name: template.name, 
              error: error instanceof Error ? error.message : 'Unknown error' 
            });
          }
        }

        return {
          content: [{ 
            type: 'text', 
            text: `Created ${results.filter(r => r.success).length}/${results.length} templates in category: ${category}\n\n${JSON.stringify(results, null, 2)}` 
          }]
        };
      }
    );

    server.tool(
      'get_user_stats',
      'Get user statistics from database',
      {
        tier: z.string().optional().describe('Filter by tier')
      },
      async ({ tier }) => {
        const where = tier ? { tier: tier as any } : {};
        
        const users = await prisma.user.findMany({
          where,
          select: {
            id: true,
            email: true,
            tier: true,
            subscriptionType: true,
            createdAt: true,
            _count: {
              select: { coverLetters: true }
            }
          }
        });

        const stats = {
          total: users.length,
          byTier: users.reduce((acc, u) => {
            acc[u.tier] = (acc[u.tier] || 0) + 1;
            return acc;
          }, {} as Record<string, number>),
          users
        };

        return {
          content: [{ 
            type: 'text', 
            text: JSON.stringify(stats, null, 2) 
          }]
        };
      }
    );

    server.tool(
      'update_template',
      'Update an existing template',
      {
        id: z.string().describe('Template ID'),
        data: z.object({
          name: z.string().optional(),
          slug: z.string().optional(),
          category: z.string().optional(),
          description: z.string().optional(),
          content: z.string().optional(),
          tone: z.string().optional(),
          active: z.boolean().optional()
        }).optional().describe('Fields to update')
      },
      async ({ id, data }) => {
        if (!data) {
          return {
            content: [{ type: 'text', text: 'No data provided to update' }]
          };
        }

        const template = await prisma.template.update({
          where: { id },
          data
        });

        return {
          content: [{ 
            type: 'text', 
            text: `Template updated!\n\nID: ${template.id}\nName: ${template.name}` 
          }]
        };
      }
    );

    server.tool(
      'delete_template',
      'Delete a template (soft delete by setting active=false)',
      {
        id: z.string().describe('Template ID')
      },
      async ({ id }) => {
        const template = await prisma.template.update({
          where: { id },
          data: { active: false }
        });

        return {
          content: [{ 
            type: 'text', 
            text: `Template "${template.name}" (ID: ${template.id}) deleted (set to inactive)` 
          }]
        };
      }
    );

    server.tool(
      'get_project_info',
      'Get project information and status',
      {},
      async () => {
        const [userCount, templateCount, coverLetterCount] = await Promise.all([
          prisma.user.count(),
          prisma.template.count({ where: { active: true } }),
          prisma.coverLetter.count()
        ]);

        return {
          content: [{ 
            type: 'text', 
            text: `
Cover Letter Generator - Project Status
======================================

Database Statistics:
- Total Users: ${userCount}
- Active Templates: ${templateCount}
- Cover Letters Generated: ${coverLetterCount}

Environment:
- Node: ${process.version}
- Database: PostgreSQL
- Framework: Next.js 16
- MCP Server: Running

Status: ✅ Active
            `.trim() 
          }]
        };
      }
    );

  },
  {
    basePath: '/api/mcp',
    capabilities: {
      tools: {
        create_template: { description: 'Create a new cover letter template' },
        list_templates: { description: 'List all cover letter templates' },
        create_category_templates: { description: 'Create multiple templates for a category' },
        get_user_stats: { description: 'Get user statistics' },
        update_template: { description: 'Update an existing template' },
        delete_template: { description: 'Delete a template' },
        get_project_info: { description: 'Get project information' }
      }
    }
  }
);
