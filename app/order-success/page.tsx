'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCartStore } from '@/store/useCartStore';
import api from '@/lib/api';
import { FiCheckCircle } from 'react-icons/fi';

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { clearCart } = useCartStore();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    if (sessionId) {
      confirmOrder(sessionId);
    } else {
      setLoading(false);
    }
  }, [searchParams]);

  const confirmOrder = async (sessionId: string) => {
    try {
      const response = await api.post('/checkout/success', { sessionId });
      setOrder(response.data.order);
      clearCart();
    } catch (error) {
      console.error('Failed to confirm order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Processing...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <FiCheckCircle className="mx-auto text-green-500 mb-4" size={64} />
          <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Thank you for your purchase. Your order has been confirmed and you will receive an email confirmation shortly.
          </p>

          {order && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8 text-left">
              <h2 className="text-2xl font-semibold mb-4">Order Details</h2>
              <p><strong>Order ID:</strong> {order._id}</p>
              <p><strong>Total:</strong> ${order.totalPrice.toFixed(2)}</p>
              <p><strong>Status:</strong> {order.isPaid ? 'Paid' : 'Pending'}</p>
            </div>
          )}

          <div className="flex gap-4 justify-center">
            <Link
              href="/books"
              className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700"
            >
              Continue Shopping
            </Link>
            <Link
              href="/profile"
              className="bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-6 py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              View Orders
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}



