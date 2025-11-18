import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import { stripe } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { sessionId } = await req.json();

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === 'paid') {
      const order = await Order.findByIdAndUpdate(
        session.metadata?.orderId,
        {
          isPaid: true,
          paidAt: new Date(),
          paymentResult: {
            id: session.payment_intent as string,
            status: session.payment_status,
            update_time: new Date().toISOString(),
            email_address: session.customer_email || '',
          },
        },
        { new: true }
      );

      return NextResponse.json({ order, success: true });
    }

    return NextResponse.json({ error: 'Payment not completed' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}



