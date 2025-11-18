import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { requireAuth } from '@/lib/auth';
import { createStripeCheckoutSession } from '@/lib/stripe';
import Order from '@/models/Order';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    
    return requireAuth(async (req, user) => {
      const { orderId } = await req.json();

      const order = await Order.findById(orderId).populate('orderItems.book');
      if (!order) {
        return NextResponse.json({ error: 'Order not found' }, { status: 404 });
      }

      if (order.user.toString() !== user._id.toString()) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
      }

      const session = await createStripeCheckoutSession(
        order.orderItems.map((item: any) => ({
          title: item.title,
          price: item.price,
          quantity: item.quantity,
        })),
        order._id.toString(),
        user.email
      );

      return NextResponse.json({ sessionId: session.id, url: session.url });
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}



