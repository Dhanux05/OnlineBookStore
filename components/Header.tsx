'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { FiShoppingCart, FiUser, FiMoon, FiSun, FiLogOut } from 'react-icons/fi';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { getItemCount } = useCartStore();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartCount = getItemCount();

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            📚 BookStore
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className={`hover:text-primary-600 dark:hover:text-primary-400 ${
                pathname === '/' ? 'text-primary-600 dark:text-primary-400 font-semibold' : ''
              }`}
            >
              Home
            </Link>
            <Link
              href="/categories"
              className={`hover:text-primary-600 dark:hover:text-primary-400 ${
                pathname === '/categories' ? 'text-primary-600 dark:text-primary-400 font-semibold' : ''
              }`}
            >
              Categories
            </Link>
            <Link
              href="/books"
              className={`hover:text-primary-600 dark:hover:text-primary-400 ${
                pathname === '/books' ? 'text-primary-600 dark:text-primary-400 font-semibold' : ''
              }`}
            >
              All Books
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="btn-click p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-110 active:scale-95 hover:rotate-12"
              aria-label="Toggle theme"
            >
              {mounted && (
                <span className="transform transition-transform duration-500">
                  {theme === 'dark' ? <FiSun size={20} className="text-yellow-400" /> : <FiMoon size={20} className="text-blue-600" />}
                </span>
              )}
            </button>

            <Link
              href="/cart"
              className="btn-click relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-110 active:scale-95"
            >
              <FiShoppingCart size={20} className="transition-transform duration-300 hover:rotate-12" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-lg animate-bounce-slow transform transition-transform duration-300 hover:scale-125">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-2">
                {user.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="btn-primary btn-click ripple px-3 py-1 text-sm rounded-lg"
                  >
                    Admin
                  </Link>
                )}
                <Link
                  href="/profile"
                  className="btn-click p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-110 active:scale-95"
                >
                  <FiUser size={20} className="transition-transform duration-300 hover:rotate-12" />
                </Link>
                <button
                  onClick={logout}
                  className="btn-click p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-110 active:scale-95 hover:bg-red-50 dark:hover:bg-red-900/20"
                  title="Logout"
                >
                  <FiLogOut size={20} className="transition-transform duration-300 hover:rotate-12" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="btn-primary btn-click ripple px-4 py-2 rounded-lg"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}



