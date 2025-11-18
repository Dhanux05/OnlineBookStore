import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Book from '@/models/Book';
import { requireAuth } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    
    return requireAuth(async (req, user) => {
      const fullUser = await User.findById(user._id).populate('cart.items.book');
      return NextResponse.json({ cart: fullUser?.cart || { items: [], total: 0 } });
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
      const { bookId, quantity = 1 } = await req.json();

      const book = await Book.findById(bookId);
      if (!book) {
        return NextResponse.json({ error: 'Book not found' }, { status: 404 });
      }

      if (book.stock < quantity) {
        return NextResponse.json(
          { error: 'Insufficient stock' },
          { status: 400 }
        );
      }

      const userDoc = await User.findById(user._id);
      if (!userDoc) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }

      // Simple cart implementation - you might want to use a separate Cart model
      const existingItemIndex = userDoc.cart?.items?.findIndex(
        (item: any) => item.book.toString() === bookId
      );

      if (existingItemIndex !== undefined && existingItemIndex >= 0) {
        userDoc.cart.items[existingItemIndex].quantity += quantity;
      } else {
        if (!userDoc.cart) {
          userDoc.cart = { items: [], total: 0 };
        }
        userDoc.cart.items.push({
          book: bookId,
          quantity,
          price: book.price,
        });
      }

      await userDoc.save();

      return NextResponse.json({ message: 'Item added to cart' });
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    
    return requireAuth(async (req, user) => {
      const { bookId } = await req.json();

      const userDoc = await User.findById(user._id);
      if (!userDoc) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }

      if (userDoc.cart?.items) {
        userDoc.cart.items = userDoc.cart.items.filter(
          (item: any) => item.book.toString() !== bookId
        );
        await userDoc.save();
      }

      return NextResponse.json({ message: 'Item removed from cart' });
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    
    return requireAuth(async (req, user) => {
      const { bookId, quantity } = await req.json();

      if (quantity < 1) {
        return NextResponse.json(
          { error: 'Quantity must be at least 1' },
          { status: 400 }
        );
      }

      const userDoc = await User.findById(user._id);
      if (!userDoc) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }

      const item = userDoc.cart?.items?.find(
        (item: any) => item.book.toString() === bookId
      );

      if (item) {
        item.quantity = quantity;
        await userDoc.save();
      }

      return NextResponse.json({ message: 'Cart updated' });
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}



