import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import Book from '@/models/Book';
import User from '@/models/User';
import { requireAuth } from '@/lib/auth';
import { sendOrderConfirmationEmail } from '@/lib/email';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    
    return requireAuth(async (req, user) => {
      const { searchParams } = new URL(req.url);
      const isAdmin = user.role === 'admin';
      
      const query: any = isAdmin ? {} : { user: user._id };
      
      const orders = await Order.find(query)
        .populate('user', 'name email')
        .populate('orderItems.book')
        .sort({ createdAt: -1 })
        .lean();

      return NextResponse.json({ orders });
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    
    return requireAuth(async (req, user) => {
      const { orderItems, shippingAddress, paymentMethod, couponCode } = await req.json();

      // Calculate prices
      let itemsPrice = 0;
      for (const item of orderItems) {
        const book = await Book.findById(item.book);
        if (!book) {
          return NextResponse.json(
            { error: `Book ${item.book} not found` },
            { status: 404 }
          );
        }
        if (book.stock < item.quantity) {
          return NextResponse.json(
            { error: `Insufficient stock for ${book.title}` },
            { status: 400 }
          );
        }
        itemsPrice += book.price * item.quantity;
      }

      const shippingPrice = itemsPrice > 50 ? 0 : 10;
      const taxPrice = itemsPrice * 0.1;
      
      let discount = 0;
      if (couponCode === 'SAVE10') {
        discount = itemsPrice * 0.1;
      } else if (couponCode === 'SAVE20') {
        discount = itemsPrice * 0.2;
      }

      const totalPrice = itemsPrice + shippingPrice + taxPrice - discount;

      // Create order
      const order = await Order.create({
        user: user._id,
        orderItems: orderItems.map((item: any) => ({
          book: item.book,
          title: item.title,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
        })),
        shippingAddress,
        paymentMethod,
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
        couponCode,
        discount,
      });

      // Update stock
      for (const item of orderItems) {
        await Book.findByIdAndUpdate(item.book, {
          $inc: { stock: -item.quantity },
        });
      }

      // Clear cart
      const userDoc = await User.findById(user._id);
      if (userDoc) {
        userDoc.cart = { items: [], total: 0 };
        await userDoc.save();
      }

      // Send confirmation email
      try {
        await sendOrderConfirmationEmail(
          user.email,
          order._id.toString(),
          orderItems,
          totalPrice
        );
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
      }

      return NextResponse.json({ order }, { status: 201 });
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}



