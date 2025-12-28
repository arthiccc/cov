export interface XenditInvoice {
  id: string;
  external_id: string;
  amount: number;
  currency: string;
  status: string;
  payment_method: string;
  invoice_url: string;
  created_at: string;
}

export interface XenditSubscription {
  id: string;
  reference_id: string;
  amount: number;
  currency: string;
  status: string;
  created_at: string;
}

export interface XenditCustomer {
  id: string;
  email: string;
  given_names?: string;
  surname?: string;
}

export async function createXenditInvoice(params: {
  externalId: string;
  amount: number;
  description: string;
  customerEmail?: string;
  customerName?: string;
}): Promise<XenditInvoice> {
  const apiKey = process.env.XENDIT_API_KEY;
  
  if (!apiKey) {
    throw new Error('XENDIT_API_KEY not configured');
  }

  const response = await fetch('https://api.xendit.co/v2/invoices', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${Buffer.from(apiKey + ':').toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      external_id: params.externalId,
      amount: params.amount,
      currency: 'IDR',
      description: params.description,
      customer: {
        email: params.customerEmail,
        given_names: params.customerName?.split(' ')[0],
        surname: params.customerName?.split(' ').slice(1).join(' '),
      },
      payment_methods: ['QRIS', 'VIRTUAL_ACCOUNT', 'GOPAY', 'DANA', 'OVO'],
      success_redirect_url: `${process.env.NEXTAUTH_URL}/dashboard?payment=success`,
      failure_redirect_url: `${process.env.NEXTAUTH_URL}/dashboard?payment=failed`,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Xendit API error: ${error}`);
  }

  return response.json();
}

export async function createXenditSubscription(params: {
  referenceId: string;
  customerId: string;
  amount: number;
  name: string;
}): Promise<XenditSubscription> {
  const apiKey = process.env.XENDIT_API_KEY;
  
  if (!apiKey) {
    throw new Error('XENDIT_API_KEY not configured');
  }

  const response = await fetch('https://api.xendit.co/v2/recurring_plans', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${Buffer.from(apiKey + ':').toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      reference_id: params.referenceId,
      customer_id: params.customerId,
      amount: params.amount,
      currency: 'IDR',
      recurring_action: 'PAYMENT',
      schedule: {
        interval: 'MONTH',
        interval_count: 1,
        total_recurrence: null,
      },
      retry_schedule: {
        interval: 'DAY',
        interval_count: 1,
        total_retry: 3,
      },
      payment_methods: [
        {
          payment_method_id: 'QRIS',
          rank: 1,
        },
        {
          payment_method_id: 'GOPAY',
          rank: 2,
        },
      ],
      immediate_action_type: 'FULL_AMOUNT',
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Xendit API error: ${error}`);
  }

  return response.json();
}

export async function createXenditCustomer(params: {
  email: string;
  name?: string;
}): Promise<XenditCustomer> {
  const apiKey = process.env.XENDIT_API_KEY;
  
  if (!apiKey) {
    throw new Error('XENDIT_API_KEY not configured');
  }

  const response = await fetch('https://api.xendit.co/v2/customers', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${Buffer.from(apiKey + ':').toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: params.email,
      given_names: params.name?.split(' ')[0],
      surname: params.name?.split(' ').slice(1).join(' '),
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Xendit API error: ${error}`);
  }

  return response.json();
}

export function verifyXenditWebhook(request: Request): boolean {
  const webhookToken = request.headers.get('x-callback-token');
  const secret = process.env.XENDIT_WEBHOOK_SECRET;
  
  return webhookToken === secret;
}
