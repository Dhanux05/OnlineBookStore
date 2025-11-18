'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookCard from '@/components/BookCard';
import SearchBar from '@/components/SearchBar';
import AIChatbot from '@/components/AIChatbot';
import api from '@/lib/api';
import { IBook } from '@/models/Book';
import { FiArrowRight } from 'react-icons/fi';

export default function Home() {
  const [featuredBooks, setFeaturedBooks] = useState<IBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedBooks();
  }, []);

  const fetchFeaturedBooks = async () => {
    try {
      const response = await api.get('/books?featured=true&limit=8');
      setFeaturedBooks(response.data.books);
    } catch (error) {
      console.error('Failed to fetch featured books:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { name: 'Fiction', icon: '📖', href: '/categories?category=Fiction' },
    { name: 'Non-fiction', icon: '📚', href: '/categories?category=Non-fiction' },
    { name: 'Academic', icon: '🎓', href: '/categories?category=Academic' },
    { name: 'Kids', icon: '🧸', href: '/categories?category=Kids' },
    { name: 'Comics', icon: '🦸', href: '/categories?category=Comics' },
    { name: 'Biography', icon: '👤', href: '/categories?category=Biography' },
  ];

  return (
    <div className="min-h-screen flex flex-col animate-fade-in">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 text-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNGMwIDQuNDE4LTMuNTgyIDgtOCA4cy04LTMuNTgyLTgtOCAzLjU4Mi04IDgtOCA4IDMuNTgyIDggOHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L2c+PC9zdmc+')] opacity-20 animate-gradient"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-down">
                <span className="bg-gradient-to-r from-white via-primary-100 to-white bg-clip-text text-transparent">
                  Discover Your Next Great Read
                </span>
              </h1>
              <p className="text-xl mb-8 text-primary-100 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                Browse thousands of books across all genres. Find your perfect story today.
              </p>
              <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <SearchBar />
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-12 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center animate-fade-in-down">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category, index) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="stagger-item bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 text-center group card-hover"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-4xl mb-2 transform transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6 float-animation">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold transition-colors duration-300 group-hover:text-primary-600 dark:group-hover:text-primary-400">
                    {category.name}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Books */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8 animate-fade-in-down">
              <h2 className="text-3xl font-bold">Featured Books</h2>
              <Link
                href="/books"
                className="flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-all duration-300 group"
              >
                View All 
                <FiArrowRight className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="shimmer h-96 rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredBooks.map((book, index) => (
                  <div
                    key={book._id.toString()}
                    className="stagger-item"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <BookCard book={book} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNGMwIDQuNDE4LTMuNTgyIDgtOCA4cy04LTMuNTgyLTgtOCAzLjU4Mi04IDgtOCA4IDMuNTgyIDggOHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L2c+PC9zdmc+')] opacity-20 animate-gradient"></div>
          <div className="container mx-auto px-4 text-center relative z-10 animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Reading?</h2>
            <p className="text-xl mb-8 text-primary-100">
              Join thousands of readers and discover your next favorite book.
            </p>
            <Link
              href="/books"
              className="btn-primary btn-click ripple inline-block px-8 py-3 rounded-lg font-semibold text-primary-600"
            >
              Browse All Books
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}

