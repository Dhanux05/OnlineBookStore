import mongoose, { Schema, Document } from 'mongoose';

export interface IBook extends Document {
  title: string;
  author: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  genre: string[];
  isbn: string;
  pages: number;
  language: string;
  publisher: string;
  publishedDate: Date;
  stock: number;
  rating: number;
  numReviews: number;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema = new Schema<IBook>(
  {
    title: {
      type: String,
      required: [true, 'Please provide a book title'],
      trim: true,
    },
    author: {
      type: String,
      required: [true, 'Please provide an author'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      min: 0,
    },
    originalPrice: {
      type: Number,
      min: 0,
    },
    image: {
      type: String,
      required: [true, 'Please provide an image URL'],
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      enum: ['Fiction', 'Non-fiction', 'Academic', 'Kids', 'Comics', 'Biography', 'Self-help'],
    },
    genre: [
      {
        type: String,
        trim: true,
      },
    ],
    isbn: {
      type: String,
      unique: true,
      sparse: true,
    },
    pages: {
      type: Number,
      min: 1,
    },
    language: {
      type: String,
      default: 'English',
    },
    publisher: String,
    publishedDate: Date,
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

BookSchema.index({ title: 'text', author: 'text', description: 'text' });

export default mongoose.models.Book || mongoose.model<IBook>('Book', BookSchema);



