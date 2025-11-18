'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuthStore } from '@/store/useAuthStore';
import api from '@/lib/api';
import { IBook } from '@/models/Book';
import { FiPlus, FiEdit, FiTrash2, FiUsers, FiBook } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function AdminPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'books' | 'users' | 'orders'>('books');
  const [books, setBooks] = useState<IBook[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showBookForm, setShowBookForm] = useState(false);
  const [editingBook, setEditingBook] = useState<IBook | null>(null);
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    description: '',
    price: '',
    originalPrice: '',
    image: '',
    category: 'Fiction',
    genre: '',
    isbn: '',
    pages: '',
    language: 'English',
    publisher: '',
    publishedDate: '',
    stock: '',
    featured: false,
  });

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/');
      return;
    }
    fetchData();
  }, [user, router, activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'books') {
        const response = await api.get('/books?limit=100');
        setBooks(response.data.books);
      } else if (activeTab === 'users') {
        const response = await api.get('/admin/users');
        setUsers(response.data.users);
      } else if (activeTab === 'orders') {
        const response = await api.get('/orders');
        setOrders(response.data.orders);
      }
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const bookData = {
        ...bookForm,
        price: parseFloat(bookForm.price),
        originalPrice: bookForm.originalPrice ? parseFloat(bookForm.originalPrice) : undefined,
        pages: bookForm.pages ? parseInt(bookForm.pages) : undefined,
        stock: parseInt(bookForm.stock),
        genre: bookForm.genre.split(',').map((g) => g.trim()),
        publishedDate: bookForm.publishedDate || undefined,
      };

      if (editingBook) {
        await api.put(`/books/${editingBook._id}`, bookData);
        toast.success('Book updated successfully');
      } else {
        await api.post('/books', bookData);
        toast.success('Book created successfully');
      }

      setShowBookForm(false);
      setEditingBook(null);
      setBookForm({
        title: '',
        author: '',
        description: '',
        price: '',
        originalPrice: '',
        image: '',
        category: 'Fiction',
        genre: '',
        isbn: '',
        pages: '',
        language: 'English',
        publisher: '',
        publishedDate: '',
        stock: '',
        featured: false,
      });
      fetchData();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to save book');
    }
  };

  const handleDeleteBook = async (bookId: string) => {
    if (!confirm('Are you sure you want to delete this book?')) return;

    try {
      await api.delete(`/books/${bookId}`);
      toast.success('Book deleted successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete book');
    }
  };

  const handleEditBook = (book: IBook) => {
    setEditingBook(book);
    setBookForm({
      title: book.title,
      author: book.author,
      description: book.description,
      price: book.price.toString(),
      originalPrice: book.originalPrice?.toString() || '',
      image: book.image,
      category: book.category,
      genre: book.genre?.join(', ') || '',
      isbn: book.isbn || '',
      pages: book.pages?.toString() || '',
      language: book.language || 'English',
      publisher: book.publisher || '',
      publishedDate: book.publishedDate ? new Date(book.publishedDate).toISOString().split('T')[0] : '',
      stock: book.stock.toString(),
      featured: book.featured || false,
    });
    setShowBookForm(true);
  };

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('books')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeTab === 'books' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            <FiBook /> Books
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeTab === 'users' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            <FiUsers /> Users
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeTab === 'orders' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            <FiUsers /> Orders
          </button>
        </div>

        {activeTab === 'books' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">Manage Books</h2>
              <button
                onClick={() => {
                  setEditingBook(null);
                  setShowBookForm(true);
                }}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 flex items-center gap-2"
              >
                <FiPlus /> Add Book
              </button>
            </div>

            {showBookForm && (
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
                <h3 className="text-xl font-semibold mb-4">
                  {editingBook ? 'Edit Book' : 'Add New Book'}
                </h3>
                <form onSubmit={handleBookSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1">Title</label>
                    <input
                      type="text"
                      required
                      value={bookForm.title}
                      onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Author</label>
                    <input
                      type="text"
                      required
                      value={bookForm.author}
                      onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Price</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={bookForm.price}
                      onChange={(e) => setBookForm({ ...bookForm, price: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <textarea
                      required
                      value={bookForm.description}
                      onChange={(e) => setBookForm({ ...bookForm, description: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Image URL</label>
                    <input
                      type="url"
                      required
                      value={bookForm.image}
                      onChange={(e) => setBookForm({ ...bookForm, image: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <select
                      value={bookForm.category}
                      onChange={(e) => setBookForm({ ...bookForm, category: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                    >
                      <option value="Fiction">Fiction</option>
                      <option value="Non-fiction">Non-fiction</option>
                      <option value="Academic">Academic</option>
                      <option value="Kids">Kids</option>
                      <option value="Comics">Comics</option>
                      <option value="Biography">Biography</option>
                      <option value="Self-help">Self-help</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Stock</label>
                    <input
                      type="number"
                      required
                      value={bookForm.stock}
                      onChange={(e) => setBookForm({ ...bookForm, stock: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={bookForm.featured}
                      onChange={(e) => setBookForm({ ...bookForm, featured: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <label className="text-sm font-medium">Featured</label>
                  </div>
                  <div className="md:col-span-2 flex gap-2">
                    <button
                      type="submit"
                      className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
                    >
                      {editingBook ? 'Update' : 'Create'} Book
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowBookForm(false);
                        setEditingBook(null);
                      }}
                      className="bg-gray-200 dark:bg-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {loading ? (
              <p>Loading...</p>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr>
                      <th className="px-4 py-3 text-left">Title</th>
                      <th className="px-4 py-3 text-left">Author</th>
                      <th className="px-4 py-3 text-left">Price</th>
                      <th className="px-4 py-3 text-left">Stock</th>
                      <th className="px-4 py-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.map((book) => (
                      <tr key={book._id} className="border-t border-gray-200 dark:border-gray-700">
                        <td className="px-4 py-3">{book.title}</td>
                        <td className="px-4 py-3">{book.author}</td>
                        <td className="px-4 py-3">${book.price.toFixed(2)}</td>
                        <td className="px-4 py-3">{book.stock}</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditBook(book)}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <FiEdit />
                            </button>
                            <button
                              onClick={() => handleDeleteBook(book._id.toString())}
                              className="text-red-600 hover:text-red-800"
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'users' && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Manage Users</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr>
                      <th className="px-4 py-3 text-left">Name</th>
                      <th className="px-4 py-3 text-left">Email</th>
                      <th className="px-4 py-3 text-left">Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id} className="border-t border-gray-200 dark:border-gray-700">
                        <td className="px-4 py-3">{user.name}</td>
                        <td className="px-4 py-3">{user.email}</td>
                        <td className="px-4 py-3 capitalize">{user.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">All Orders</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order._id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-semibold">Order #{order._id.slice(-8)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">${order.totalPrice.toFixed(2)}</p>
                        <p className={`text-sm ${order.isPaid ? 'text-green-600' : 'text-yellow-600'}`}>
                          {order.isPaid ? 'Paid' : 'Pending'}
                        </p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {order.orderItems.length} item(s)
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}



