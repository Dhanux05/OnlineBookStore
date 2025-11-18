'use client';

import Image from 'next/image';
import Link from 'next/link';
import { IBook } from '@/models/Book';
import { FiStar, FiHeart } from 'react-icons/fi';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '@/lib/api';

interface BookCardProps {
  book: IBook;
  onWishlistToggle?: () => void;
  isInWishlist?: boolean;
}

export default function BookCard({ book, onWishlistToggle, isInWishlist }: BookCardProps) {
  const { addItem } = useCartStore();
  const { user, token } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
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

    setLoading(true);
    try {
      if (isInWishlist) {
        await api.delete('/wishlist', { data: { bookId: book._id } });
        toast.success('Removed from wishlist');
      } else {
        await api.post('/wishlist', { bookId: book._id });
        toast.success('Added to wishlist');
      }
      onWishlistToggle?.();
    } catch (error) {
      toast.error('Failed to update wishlist');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden card-hover group">
      <Link href={`/books/${book._id}`}>
        <div className="relative h-64 w-full overflow-hidden">
          <Image
            src={book.image || '/placeholder-book.jpg'}
            alt={book.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          {book.originalPrice && book.originalPrice > book.price && (
            <span className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg transform transition-all duration-300 group-hover:scale-110 animate-pulse-slow">
              {Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)}% OFF
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/books/${book._id}`}>
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 transition-colors duration-300 group-hover:text-primary-600 dark:group-hover:text-primary-400">
            {book.title}
          </h3>
        </Link>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-2 transition-colors duration-300 group-hover:text-gray-800 dark:group-hover:text-gray-200">
          by {book.author}
        </p>

        <div className="flex items-center mb-3">
          <div className="flex items-center">
            <FiStar className="text-yellow-400 fill-yellow-400 transform transition-transform duration-300 group-hover:scale-125" />
            <span className="ml-1 text-sm font-medium">{book.rating.toFixed(1)}</span>
          </div>
          <span className="text-gray-500 dark:text-gray-400 text-sm ml-2">
            ({book.numReviews} reviews)
          </span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent transition-all duration-300 group-hover:from-primary-700 group-hover:to-primary-800">
              ${book.price.toFixed(2)}
            </span>
            {book.originalPrice && book.originalPrice > book.price && (
              <span className="text-gray-500 line-through ml-2 text-sm">
                ${book.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleAddToCart}
            className="btn-primary btn-click ripple flex-1 px-4 py-2 rounded-lg font-medium"
          >
            Add to Cart
          </button>
          <button
            onClick={handleWishlist}
            disabled={loading}
            className={`btn-click p-2 rounded-lg border transition-all duration-300 transform hover:scale-110 active:scale-95 ${
              isInWishlist
                ? 'bg-gradient-to-r from-red-50 to-red-100 border-red-300 text-red-600 dark:from-red-900/30 dark:to-red-800/30 dark:border-red-800 dark:text-red-400 shadow-md'
                : 'border-gray-300 hover:border-red-300 hover:bg-red-50 dark:border-gray-600 dark:hover:border-red-800 dark:hover:bg-red-900/20'
            }`}
          >
            <FiHeart className={`transition-all duration-300 ${isInWishlist ? 'fill-current scale-125' : ''}`} />
          </button>
        </div>

        {book.stock < 10 && book.stock > 0 && (
          <p className="text-orange-600 text-sm mt-2 animate-pulse">Only {book.stock} left!</p>
        )}
        {book.stock === 0 && (
          <p className="text-red-600 text-sm mt-2">Out of Stock</p>
        )}
      </div>
    </div>
  );
}



