import { NextRequest, NextResponse } from 'next/server';
import { verifyXenditWebhook } from '@/lib/payments/xendit';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const isValid = verifyXenditWebhook(request);
    
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid webhook' }, { status: 401 });
    }

    const webhook = await request.json();
    console.log('Webhook received:', webhook.event_type);

    if (webhook.event_type === 'invoice.paid') {
      await handleInvoicePaid(webhook.data);
    }

    if (webhook.event_type === 'recurring.payment.succeeded') {
      await handleSubscriptionPaid(webhook.data);
    }

    if (webhook.event_type === 'invoice.expired') {
      await handleInvoiceExpired(webhook.data);
    }

    if (webhook.event_type === 'recurring.payment.failed') {
      await handleSubscriptionFailed(webhook.data);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}

async function handleInvoicePaid(invoice: any) {
  const externalId = invoice.external_id;
  const [type, userId, tier] = externalId.split('_');

  if (type === 'lifetime') {
    await prisma.user.update({
      where: { id: userId },
      data: {
        tier: tier.toUpperCase(),
        subscriptionType: 'LIFETIME',
        subscriptionId: invoice.id,
      },
    });
    console.log(`User ${userId} upgraded to ${tier} (lifetime)`);
  }
}

async function handleSubscriptionPaid(subscription: any) {
  const referenceId = subscription.reference_id;
  const [type, userId, tier] = referenceId.split('_');

  if (type === 'monthly') {
    await prisma.user.update({
      where: { id: userId },
      data: {
        tier: tier.toUpperCase(),
        subscriptionType: 'MONTHLY',
        subscriptionId: subscription.id,
      },
    });
    console.log(`User ${userId} subscription renewed for ${tier}`);
  }
}

async function handleInvoiceExpired(invoice: any) {
  console.log('Invoice expired:', invoice.external_id);
}

async function handleSubscriptionFailed(subscription: any) {
  console.log('Subscription payment failed:', subscription.reference_id);
}
