import { NextRequest, NextResponse } from 'next/server';
import { createXenditInvoice, createXenditSubscription, createXenditCustomer } from '@/lib/payments/xendit';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tier, billingType, userId } = body;

    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const prices = {
      pro: { monthly: 20000, lifetime: 200000 },
      max: { monthly: 50000, lifetime: 500000 },
    };

    const price = prices[tier as keyof typeof prices];
    if (!price) {
      return NextResponse.json({ error: 'Invalid tier' }, { status: 400 });
    }

    const amount = billingType === 'lifetime' ? price.lifetime : price.monthly;

    if (billingType === 'lifetime') {
      const invoice = await createXenditInvoice({
        externalId: `lifetime_${userId}_${tier}`,
        amount,
        description: `Lifetime ${tier.toUpperCase()} Access`,
        customerEmail: user.email,
        customerName: user.name,
      });

      return NextResponse.json({ 
        invoiceUrl: invoice.invoice_url,
        invoiceId: invoice.id,
        amount
      });
    }

    if (billingType === 'monthly') {
      let xenditCustomerId = user.xenditCustomerId;

      if (!xenditCustomerId) {
        const customer = await createXenditCustomer({
          email: user.email,
          name: user.name,
        });
        xenditCustomerId = customer.id;
        
        await prisma.user.update({
          where: { id: userId },
          data: { xenditCustomerId }
        });
      }

      const subscription = await createXenditSubscription({
        referenceId: `monthly_${userId}_${tier}`,
        customerId: xenditCustomerId,
        amount,
        name: `${tier.toUpperCase()} Monthly`,
      });

      return NextResponse.json({ 
        success: true,
        subscriptionId: subscription.id,
        amount
      });
    }

    return NextResponse.json({ error: 'Invalid billing type' }, { status: 400 });
  } catch (error) {
    console.error('Payment creation error:', error);
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Failed to create payment' 
    }, { status: 500 });
  }
}
