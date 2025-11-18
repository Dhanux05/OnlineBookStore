import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Book from '@/models/Book';

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const category = searchParams.get('category');
    const genre = searchParams.get('genre');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const order = searchParams.get('order') || 'desc';
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');

    const query: any = {};

    if (category) query.category = category;
    if (genre) query.genre = { $in: [genre] };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }
    if (search) {
      query.$text = { $search: search };
    }
    if (featured === 'true') {
      query.featured = true;
    }

    const sortOptions: any = {};
    if (sortBy === 'price') {
      sortOptions.price = order === 'asc' ? 1 : -1;
    } else if (sortBy === 'rating') {
      sortOptions.rating = order === 'desc' ? -1 : 1;
    } else {
      sortOptions[sortBy] = order === 'asc' ? 1 : -1;
    }

    const skip = (page - 1) * limit;

    const books = await Book.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Book.countDocuments(query);

    return NextResponse.json({
      books,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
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
    const { requireAdmin } = await import('@/lib/auth');
    
    return requireAdmin(async (req, user) => {
      const bookData = await req.json();
      const book = await Book.create(bookData);
      return NextResponse.json(book, { status: 201 });
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}



