import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { requireAuth } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    
    return requireAuth(async (req, user) => {
      const userDoc = await User.findById(user._id).populate('wishlist');
      return NextResponse.json({ wishlist: userDoc?.wishlist || [] });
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
      const { bookId } = await req.json();

      const userDoc = await User.findById(user._id);
      if (!userDoc) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }

      if (!userDoc.wishlist.includes(bookId)) {
        userDoc.wishlist.push(bookId);
        await userDoc.save();
      }

      return NextResponse.json({ message: 'Added to wishlist' });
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

      userDoc.wishlist = userDoc.wishlist.filter(
        (id: any) => id.toString() !== bookId
      );
      await userDoc.save();

      return NextResponse.json({ message: 'Removed from wishlist' });
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}



