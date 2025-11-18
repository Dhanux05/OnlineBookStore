import { NextRequest, NextResponse } from 'next/server';
import { getAIResponse } from '@/lib/openai';
import connectDB from '@/lib/mongodb';
import Book from '@/models/Book';

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Please provide a message' },
        { status: 400 }
      );
    }

    // Get context about available books
    await connectDB();
    const categories = await Book.distinct('category');
    const genres = await Book.distinct('genre');
    const featuredBooks = await Book.find({ featured: true })
      .limit(5)
      .select('title author category')
      .lean();

    const context = `Available categories: ${categories.join(', ')}. 
    Popular genres: ${genres.flat().slice(0, 10).join(', ')}.
    Featured books: ${featuredBooks.map((b) => `${b.title} by ${b.author}`).join(', ')}.`;

    const response = await getAIResponse(message, context);

    return NextResponse.json({ response });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}



