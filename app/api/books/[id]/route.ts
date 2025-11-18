import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Book from '@/models/Book';
import Review from '@/models/Review';
import { requireAdmin } from '@/lib/auth';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const book = await Book.findById(params.id).lean();
    if (!book) {
      return NextResponse.json({ error: 'Book not found' }, { status: 404 });
    }

    const reviews = await Review.find({ book: params.id })
      .populate('user', 'name')
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ book, reviews });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    
    return requireAdmin(async (req, user) => {
      const bookData = await req.json();
      const book = await Book.findByIdAndUpdate(params.id, bookData, {
        new: true,
        runValidators: true,
      });

      if (!book) {
        return NextResponse.json({ error: 'Book not found' }, { status: 404 });
      }

      return NextResponse.json(book);
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    
    return requireAdmin(async (req, user) => {
      const book = await Book.findByIdAndDelete(params.id);
      if (!book) {
        return NextResponse.json({ error: 'Book not found' }, { status: 404 });
      }
      return NextResponse.json({ message: 'Book deleted successfully' });
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}



