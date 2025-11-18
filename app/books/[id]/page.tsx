'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AIChatbot from '@/components/AIChatbot';
import api from '@/lib/api';
import { IBook } from '@/models/Book';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { FiStar, FiHeart, FiShoppingCart } from 'react-icons/fi';
import toast from 'react-hot-toast';

interface Review {
  _id: string;
  user: { name: string };
  rating: number;
  comment: string;
  createdAt: string;
}

export default function BookDetailsPage() {
  const params = useParams();
  const { addItem } = useCartStore();
  const { user, token } = useAuthStore();
  const [book, setBook] = useState<IBook | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchBookDetails();
      if (user) {
        checkWishlist();
      }
    }
  }, [params.id, user]);

  const fetchBookDetails = async () => {
    try {
      const response = await api.get(`/books/${params.id}`);
      setBook(response.data.book);
      setReviews(response.data.reviews || []);
    } catch (error) {
      toast.error('Failed to load book details');
    } finally {
      setLoading(false);
    }
  };

  const checkWishlist = async () => {
    try {
      const response = await api.get('/wishlist');
      const wishlist = response.data.wishlist || [];
      setIsInWishlist(wishlist.some((b: any) => b._id === params.id));
    } catch (error) {
      // Ignore
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    if (!book) return;
    addItem({
      book: book._id.toString(),
      title: book.title,
      image: book.image,
      price: book.price,
      quantity: 1,
    });
    toast.success('Added to cart!');
  };

  const handleWishlist = async () => {
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }

    try {
      if (isInWishlist) {
        await api.delete('/wishlist', { data: { bookId: params.id } });
        setIsInWishlist(false);
        toast.success('Removed from wishlist');
      } else {
        await api.post('/wishlist', { bookId: params.id });
        setIsInWishlist(true);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      toast.error('Failed to update wishlist');
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to submit a review');
      return;
    }

    setSubmittingReview(true);
    try {
      await api.post(`/books/${params.id}/reviews`, reviewForm);
      toast.success('Review submitted!');
      setReviewForm({ rating: 5, comment: '' });
      fetchBookDetails();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Book not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Book Image */}
          <div className="relative h-[600px] w-full">
            <Image
              src={book.image || '/placeholder-book.jpg'}
              alt={book.title}
              fill
              className="object-contain rounded-lg"
            />
          </div>

          {/* Book Info */}
          <div>
            <h1 className="text-4xl font-bold mb-4">{book.title}</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">by {book.author}</p>

            <div className="flex items-center mb-6">
              <div className="flex items-center mr-4">
                <FiStar className="text-yellow-400 fill-yellow-400" size={24} />
                <span className="ml-2 text-xl font-semibold">{book.rating.toFixed(1)}</span>
              </div>
              <span className="text-gray-600 dark:text-gray-400">
                ({book.numReviews} reviews)
              </span>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-4xl font-bold text-primary-600 dark:text-primary-400">
                  ${book.price.toFixed(2)}
                </span>
                {book.originalPrice && book.originalPrice > book.price && (
                  <span className="text-2xl text-gray-500 line-through">
                    ${book.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {book.stock > 0 ? `In Stock (${book.stock} available)` : 'Out of Stock'}
              </p>
            </div>

            <div className="mb-6 space-y-2">
              <p><strong>Category:</strong> {book.category}</p>
              {book.genre && book.genre.length > 0 && (
                <p><strong>Genres:</strong> {book.genre.join(', ')}</p>
              )}
              {book.pages && <p><strong>Pages:</strong> {book.pages}</p>}
              {book.language && <p><strong>Language:</strong> {book.language}</p>}
              {book.publisher && <p><strong>Publisher:</strong> {book.publisher}</p>}
            </div>

            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={book.stock === 0}
                className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <FiShoppingCart /> Add to Cart
              </button>
              <button
                onClick={handleWishlist}
                className={`px-6 py-3 rounded-lg border flex items-center gap-2 ${
                  isInWishlist
                    ? 'bg-red-50 border-red-300 text-red-600 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400'
                    : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <FiHeart className={isInWishlist ? 'fill-current' : ''} /> Wishlist
              </button>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Description</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {book.description}
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Reviews</h2>

          {user && (
            <form onSubmit={handleSubmitReview} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
              <h3 className="text-lg font-semibold mb-4">Write a Review</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Rating</label>
                <select
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} Star{r !== 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Comment</label>
                <textarea
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                  placeholder="Share your thoughts about this book..."
                />
              </div>
              <button
                type="submit"
                disabled={submittingReview}
                className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 disabled:opacity-50"
              >
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          )}

          <div className="space-y-4">
            {reviews.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400">No reviews yet. Be the first to review!</p>
            ) : (
              reviews.map((review) => (
                <div key={review._id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{review.user.name}</span>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <FiStar
                            key={i}
                            className={i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                            size={16}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {review.comment && <p className="text-gray-700 dark:text-gray-300">{review.comment}</p>}
                </div>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}



