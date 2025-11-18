import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Review from '@/models/Review';
import Book from '@/models/Book';
import { requireAuth } from '@/lib/auth';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    return requireAuth(async (req, user) => {
      const { rating, comment } = await req.json();

      if (!rating || rating < 1 || rating > 5) {
        return NextResponse.json(
          { error: 'Please provide a valid rating (1-5)' },
          { status: 400 }
        );
      }

      const existingReview = await Review.findOne({
        book: params.id,
        user: user._id,
      });

      if (existingReview) {
        existingReview.rating = rating;
        existingReview.comment = comment || '';
        await existingReview.save();
      } else {
        await Review.create({
          user: user._id,
          book: params.id,
          rating,
          comment: comment || '',
        });
      }

      // Update book rating
      const reviews = await Review.find({ book: params.id });
      const avgRating =
        reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

      await Book.findByIdAndUpdate(params.id, {
        rating: avgRating,
        numReviews: reviews.length,
      });

      return NextResponse.json({ message: 'Review submitted successfully' });
    })(req);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}



