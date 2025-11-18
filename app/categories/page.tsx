'use client';

import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookCard from '@/components/BookCard';
import AIChatbot from '@/components/AIChatbot';
import api from '@/lib/api';
import { IBook } from '@/models/Book';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CategoriesPage() {
  const searchParams = useSearchParams();
  const category = searchParams.get('category') || '';
  const [books, setBooks] = useState<IBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (category) {
      fetchBooks();
    }
  }, [category]);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/books?category=${category}&limit=20`);
      setBooks(response.data.books);
    } catch (error) {
      console.error('Failed to fetch books:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { name: 'Fiction', icon: '📖', description: 'Explore fictional worlds and stories' },
    { name: 'Non-fiction', icon: '📚', description: 'Real stories and facts' },
    { name: 'Academic', icon: '🎓', description: 'Educational and scholarly books' },
    { name: 'Kids', icon: '🧸', description: 'Books for children' },
    { name: 'Comics', icon: '🦸', description: 'Graphic novels and comics' },
    { name: 'Biography', icon: '👤', description: 'Life stories and memoirs' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        {!category ? (
          <>
            <h1 className="text-3xl font-bold mb-8">Browse Categories</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  href={`/categories?category=${cat.name}`}
                  className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center"
                >
                  <div className="text-6xl mb-4">{cat.icon}</div>
                  <h2 className="text-2xl font-bold mb-2">{cat.name}</h2>
                  <p className="text-gray-600 dark:text-gray-400">{cat.description}</p>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="mb-8">
              <Link href="/categories" className="text-primary-600 dark:text-primary-400 hover:underline mb-4 inline-block">
                ← Back to Categories
              </Link>
              <h1 className="text-3xl font-bold">{category} Books</h1>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-gray-200 dark:bg-gray-700 animate-pulse h-96 rounded-lg" />
                ))}
              </div>
            ) : books.length === 0 ? (
              <p className="text-center text-xl text-gray-600 dark:text-gray-400 py-12">
                No books found in this category
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {books.map((book) => (
                  <BookCard key={book._id.toString()} book={book} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}



