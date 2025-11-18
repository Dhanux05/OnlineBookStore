# Online Book Shopping Website

A modern, full-stack online bookstore built with Next.js, React, TailwindCSS, Node.js, Express, MongoDB, and Stripe.

## Features

- 🛒 Complete shopping cart functionality
- 🔐 User authentication with JWT
- 📚 Book browsing with categories and filters
- ⭐ Ratings and reviews system
- 🤖 AI Assistant chatbot for book recommendations
- 💳 Stripe payment integration
- 📧 Order confirmation emails
- 🌓 Dark/Light theme toggle
- 👨‍💼 Admin panel for managing books and users
- 🔍 Search functionality
- ❤️ Wishlist/Save for later

## Tech Stack

- **Frontend**: Next.js 14, React, TailwindCSS
- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose
- **Payment**: Stripe
- **AI**: OpenAI API
- **Email**: Nodemailer

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB running locally or MongoDB Atlas account
- Stripe account (for payments)
- OpenAI API key (for chatbot)

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd onlinebook
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your credentials:
```env
MONGODB_URI=mongodb://localhost:27017/onlinebook
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
OPENAI_API_KEY=sk-your-openai-api-key
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
NEXTAUTH_URL=http://localhost:3000
```

4. Seed the database (optional)
```bash
node scripts/seed.js
```
This will create an admin user and sample books.

5. Run the development server
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
onlinebook/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── (auth)/           # Auth pages
│   ├── (shop)/           # Shop pages
│   └── layout.tsx        # Root layout
├── components/            # React components
├── lib/                   # Utilities and configs
├── models/                # MongoDB models
├── public/                # Static assets
└── types/                 # TypeScript types
```

## Deployment

### Vercel (Recommended for Next.js)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and sign in
3. Click "New Project" and import your repository
4. Add all environment variables from `.env.local`:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `OPENAI_API_KEY`
   - `EMAIL_USER`
   - `EMAIL_PASS`
   - `NEXTAUTH_URL` (your Vercel deployment URL)
5. Click "Deploy"

### MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and add it to `.env.local`

### Stripe Setup

1. Create a free account at [Stripe](https://stripe.com)
2. Get your API keys from the Dashboard
3. Use test keys for development (they start with `sk_test_` and `pk_test_`)
4. Add both keys to `.env.local`

### OpenAI Setup

1. Create an account at [OpenAI](https://platform.openai.com)
2. Generate an API key
3. Add it to `.env.local`

### Email Setup (Gmail)

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
3. Use your Gmail address and the app password in `.env.local`

## Default Admin Credentials

Email: admin@bookstore.com
Password: admin123

**⚠️ Change these in production!**

## License

MIT

