const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

const User = require('../models/User').default;
const Book = require('../models/Book').default;

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@bookstore.com' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'Admin User',
        email: 'admin@bookstore.com',
        password: hashedPassword,
        role: 'admin',
      });
      console.log('Admin user created');
    }

    // Create sample books
    const books = [
      {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        description: 'A classic American novel set in the Jazz Age, following the mysterious millionaire Jay Gatsby and his obsession with Daisy Buchanan.',
        price: 12.99,
        originalPrice: 15.99,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
        category: 'Fiction',
        genre: ['Classic', 'Literary Fiction'],
        isbn: '978-0-7432-7356-5',
        pages: 180,
        language: 'English',
        publisher: 'Scribner',
        publishedDate: new Date('1925-04-10'),
        stock: 50,
        rating: 4.5,
        numReviews: 120,
        featured: true,
      },
      {
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        description: 'A gripping tale of racial injustice and childhood innocence in the American South.',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
        category: 'Fiction',
        genre: ['Classic', 'Literary Fiction'],
        isbn: '978-0-06-112008-4',
        pages: 376,
        language: 'English',
        publisher: 'J.B. Lippincott & Co.',
        publishedDate: new Date('1960-07-11'),
        stock: 40,
        rating: 4.8,
        numReviews: 200,
        featured: true,
      },
      {
        title: '1984',
        author: 'George Orwell',
        description: 'A dystopian social science fiction novel about totalitarian surveillance and thought control.',
        price: 13.99,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
        category: 'Fiction',
        genre: ['Dystopian', 'Science Fiction'],
        isbn: '978-0-452-28423-4',
        pages: 328,
        language: 'English',
        publisher: 'Secker & Warburg',
        publishedDate: new Date('1949-06-08'),
        stock: 35,
        rating: 4.7,
        numReviews: 180,
        featured: true,
      },
      {
        title: 'Sapiens: A Brief History of Humankind',
        author: 'Yuval Noah Harari',
        description: 'An exploration of how Homo sapiens conquered the world through cognitive, agricultural, and scientific revolutions.',
        price: 16.99,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
        category: 'Non-fiction',
        genre: ['History', 'Anthropology'],
        isbn: '978-0-06-231609-7',
        pages: 464,
        language: 'English',
        publisher: 'Harper',
        publishedDate: new Date('2011-01-01'),
        stock: 60,
        rating: 4.6,
        numReviews: 150,
        featured: true,
      },
      {
        title: 'The Cat in the Hat',
        author: 'Dr. Seuss',
        description: 'A classic children\'s book featuring the mischievous Cat in the Hat.',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
        category: 'Kids',
        genre: ['Children', 'Picture Book'],
        isbn: '978-0-394-80001-1',
        pages: 61,
        language: 'English',
        publisher: 'Random House',
        publishedDate: new Date('1957-03-12'),
        stock: 100,
        rating: 4.9,
        numReviews: 300,
        featured: false,
      },
    ];

    for (const bookData of books) {
      const existingBook = await Book.findOne({ title: bookData.title });
      if (!existingBook) {
        await Book.create(bookData);
        console.log(`Created book: ${bookData.title}`);
      }
    }

    console.log('Seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();



