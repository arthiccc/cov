# Cover Letter Generator 🚀

Professional cover letter generator with AI-powered templates. Built with Next.js, powered by GLM-4.7, payments via Xendit.

## Features

- ✨ **119+ Templates** across 15 categories
- 🎯 **God-Chad Mode** - Bold, confident, no BS
- 🇮🇩 **Indonesia Payments** - Xendit (QRIS, GoPay, OVO, DANA, VA)
- 🤖 **AI-Powered** - GLM-4.7 generates tailored letters
- 💳 **Instant Activation** - Payment triggers immediate access
- 📄 **PDF Export** - For Pro & Max tiers
- 🔧 **MCP Server** - For project management and development

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: TailwindCSS, Framer Motion
- **Database**: PostgreSQL with Prisma ORM
- **AI**: GLM-4.7 (via available models)
- **Payments**: Xendit
- **MCP**: @vercel/mcp-adapter

## Prerequisites

- Node.js 18+
- PostgreSQL database
- Xendit account (for payments)
- GitHub account (for private repo)

## Installation

1. Clone repository:
```bash
git clone https://github.com/your-username/cover-letter-gen.git
cd cover-letter-gen
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add:
- `DATABASE_URL` - PostgreSQL connection string
- `XENDIT_API_KEY` - Xendit API key
- `XENDIT_SECRET_KEY` - Xendit secret key
- `XENDIT_WEBHOOK_SECRET` - Webhook verification secret
- `NEXTAUTH_SECRET` - NextAuth secret
- `NEXTAUTH_URL` - App URL

4. Set up database:
```bash
npm run db:push
npm run db:seed
```

5. Run development server:
```bash
npm run dev
```

Visit http://localhost:3000

## Database Schema

### User
- Email, name, tier (BASIC/PRO/MAX)
- Subscription type and ID
- Xendit customer ID

### CoverLetter
- Template, tone, content
- Company, position, category
- Links to user

### Template
- Name, slug, category, description
- Content, tone (professional/casual/chad)
- Active status

## Pricing Tiers

| Tier | Monthly | Lifetime | Features |
|------|----------|-----------|----------|
| Basic | Free | - | 5 letters/month, 3 templates |
| Pro | Rp 20,000 | Rp 200,000 | Unlimited letters, 119+ templates, PDF export |
| Max | Rp 50,000 | Rp 500,000 | Everything + AI customization, API access, priority queue |

## Payment Integration (Xendit)

### Setup
1. Create Xendit account: https://dashboard.xendit.co/register
2. Get API keys from dashboard
3. Configure webhook endpoint: `https://your-domain.com/api/webhooks/xendit`

### Supported Methods
- QRIS (QR code payment)
- GoPay
- OVO
- DANA
- Virtual Account (VA)
- Credit/Debit Card

### Instant Activation
Webhook events trigger immediate tier update:
- `invoice.paid` - Lifetime payment
- `recurring.payment.succeeded` - Subscription payment

## MCP Server

The MCP server is for **project management**, not cover letter generation.

### Available Tools

#### Template Management
- `create_template` - Create new template
- `list_templates` - List all templates
- `update_template` - Update existing template
- `delete_template` - Soft delete template
- `create_category_templates` - Bulk create templates

#### User Management
- `get_user_stats` - Get user statistics
- `update_user_tier` - Update user tier

#### Project Info
- `get_project_info` - Get project status and stats

### Local Development

1. Install mcp-remote:
```bash
npm install -g mcp-remote
```

2. Update `.mcp.json`:
```json
{
  "mcpServers": {
    "cover-letter-project": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "http://localhost:3000/api/mcp"]
    }
  }
}
```

3. Use with Claude Desktop or Cursor

## Deployment

### Vercel (Recommended)

1. Push to GitHub (private repo)
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Manual Deployment

```bash
npm run build
npm start
```

## Project Structure

```
cover-letter-app/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── mcp/         # MCP server
│   │   ├── payments/     # Payment endpoints
│   │   ├── webhooks/     # Webhook handlers
│   │   └── auth/        # Authentication
│   ├── (marketing)/        # Marketing pages
│   ├── (dashboard)/       # Dashboard pages
│   └── layout.tsx
├── components/             # React components
│   ├── ui/               # shadcn/ui components
│   ├── marketing/          # Landing page components
│   └── dashboard/         # Dashboard components
├── lib/
│   ├── db.ts              # Prisma client
│   ├── mcp/              # MCP server
│   ├── payments/          # Payment logic
│   └── utils.ts          # Utilities
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts            # Seed script
└── .mcp.json              # MCP config
```

## Templates Categories

1. **Engineering & Tech** (12 templates)
2. **Creative & Design** (10 templates)
3. **Marketing & Sales** (10 templates)
4. **Finance & Business** (10 templates)
5. **Healthcare & Medical** (10 templates)
6. **Education & Teaching** (8 templates)
7. **Customer Service** (6 templates)
8. **Human Resources** (6 templates)
9. **Legal** (6 templates)
10. **Operations & Logistics** (6 templates)
11. **Data & Analytics** (6 templates)
12. **Product Management** (5 templates)
13. **Entry-Level & Internships** (8 templates)
14. **Startup/Casual Mode** (8 templates)
15. **God-Chad Mode** (8 templates)

**Total: 119+ templates**

## Development

### Adding New Templates

Use MCP server to add templates:

```bash
# Connect to MCP server via Claude/Cursor
# Use create_template tool
```

Or directly:
```typescript
await prisma.template.create({
  data: {
    name: 'New Template',
    slug: 'new-template',
    category: 'engineering',
    content: 'Your template content...',
    tone: 'professional',
    active: true
  }
});
```

### Running Tests

```bash
npm run test
```

### Building

```bash
npm run build
```

## License

Proprietary - All rights reserved

## Support

For issues or questions, please open a GitHub issue or contact support.

---

Built with ❤️ in Indonesia 🇮🇩
# cov
