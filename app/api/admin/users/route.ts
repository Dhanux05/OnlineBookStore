import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { requireAdmin } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    
    return requireAdmin(async (req, user) => {
      const users = await User.find().select('-password').lean();
      return NextResponse.json({ users });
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
    
    return requireAdmin(async (req, user) => {
      const { userId, role } = await req.json();

      const updatedUser = await User.findByIdAndUpdate(
        userId,
        { role },
        { new: true }
      ).select('-password');

      if (!updatedUser) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }

      return NextResponse.json({ user: updatedUser });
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
    
    return requireAdmin(async (req, user) => {
      const { userId } = await req.json();

      if (userId === user._id.toString()) {
        return NextResponse.json(
          { error: 'Cannot delete yourself' },
          { status: 400 }
        );
      }

      await User.findByIdAndDelete(userId);
      return NextResponse.json({ message: 'User deleted successfully' });
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}



