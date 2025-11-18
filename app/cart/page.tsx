'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function CartPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    router.push('/checkout');
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-12 animate-fade-in-up">
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">Your cart is empty</p>
            <Link
              href="/books"
              className="btn-primary btn-click ripple inline-block px-6 py-3 rounded-lg font-semibold"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, index) => (
                <div
                  key={item.book}
                  className="stagger-item bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl flex flex-col md:flex-row gap-4 transition-all duration-300 card-hover"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative w-full md:w-32 h-48 md:h-32 overflow-hidden rounded-lg group">
                    <Image
                      src={item.image || '/placeholder-book.jpg'}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <div className="flex-1">
                    <Link href={`/books/${item.book}`}>
                      <h3 className="text-xl font-semibold mb-2 transition-colors duration-300 hover:text-primary-600 dark:hover:text-primary-400">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent mb-4">
                      ${item.price.toFixed(2)}
                    </p>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.book, item.quantity - 1)}
                          className="btn-click p-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300 active:bg-gray-200 dark:active:bg-gray-600"
                        >
                          <FiMinus className="transition-transform duration-300 active:scale-75" />
                        </button>
                        <span className="px-4 py-2 font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.book, item.quantity + 1)}
                          className="btn-click p-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300 active:bg-gray-200 dark:active:bg-gray-600"
                        >
                          <FiPlus className="transition-transform duration-300 active:scale-75" />
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          removeItem(item.book);
                          toast.success('Item removed from cart');
                        }}
                        className="btn-click p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-300 transform hover:scale-110 active:scale-95"
                      >
                        <FiTrash2 className="transition-transform duration-300 hover:rotate-12" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xl font-semibold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl hover:shadow-2xl sticky top-24 transition-all duration-300 animate-fade-in-up">
                <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between transition-colors duration-300 hover:text-primary-600 dark:hover:text-primary-400">
                    <span>Subtotal</span>
                    <span>${getTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between transition-colors duration-300 hover:text-primary-600 dark:hover:text-primary-400">
                    <span>Shipping</span>
                    <span>{getTotal() > 50 ? 'Free' : '$10.00'}</span>
                  </div>
                  <div className="flex justify-between transition-colors duration-300 hover:text-primary-600 dark:hover:text-primary-400">
                    <span>Tax</span>
                    <span>${(getTotal() * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                      <span>Total</span>
                      <span>
                        ${(getTotal() + (getTotal() > 50 ? 0 : 10) + getTotal() * 0.1).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="btn-primary btn-click ripple w-full py-3 rounded-lg font-semibold mb-4"
                >
                  Proceed to Checkout
                </button>

                <Link
                  href="/books"
                  className="block text-center text-primary-600 dark:text-primary-400 hover:underline"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}



