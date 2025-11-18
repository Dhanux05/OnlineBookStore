# Deployment Guide

This guide will help you deploy the Online Book Store to production.

## Prerequisites

- GitHub account
- MongoDB Atlas account (or your own MongoDB instance)
- Stripe account
- OpenAI API key
- Email service (Gmail or other)

## Step-by-Step Deployment

### 1. Prepare Your Code

1. Make sure all your code is committed to Git
2. Push to a GitHub repository

### 2. Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user (save the username and password)
4. Whitelist IP addresses (use `0.0.0.0/0` for Vercel)
5. Get your connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/onlinebook?retryWrites=true&w=majority
   ```

### 3. Set Up Stripe

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Get your API keys (use Live keys for production)
3. Set up webhook endpoints if needed

### 4. Deploy to Vercel

1. Go to [Vercel](https://vercel.com) and sign in with GitHub
2. Click "New Project"
3. Import your GitHub repository
4. Configure the project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. Add Environment Variables:
   ```
   MONGODB_URI=mongodb+srv://...
   JWT_SECRET=your-production-secret-key
   STRIPE_SECRET_KEY=sk_live_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
   OPENAI_API_KEY=sk-...
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   NEXTAUTH_URL=https://your-app.vercel.app
   ```
6. Click "Deploy"

### 5. Post-Deployment

1. Update `NEXTAUTH_URL` in Vercel environment variables to your actual domain
2. Run the seed script to create admin user:
   ```bash
   # You can do this by creating a one-time API route or using MongoDB Compass
   ```
3. Test the deployment:
   - Visit your Vercel URL
   - Test user registration
   - Test admin login
   - Test book creation
   - Test checkout flow

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Secret for JWT tokens | `your-secret-key` |
| `STRIPE_SECRET_KEY` | Stripe secret key | `sk_live_...` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | `pk_live_...` |
| `OPENAI_API_KEY` | OpenAI API key | `sk-...` |
| `EMAIL_USER` | Email address for sending emails | `your-email@gmail.com` |
| `EMAIL_PASS` | Email app password | `your-app-password` |
| `NEXTAUTH_URL` | Your application URL | `https://your-app.vercel.app` |

## Troubleshooting

### Database Connection Issues
- Check MongoDB Atlas IP whitelist
- Verify connection string format
- Ensure database user has proper permissions

### Stripe Issues
- Verify API keys are correct
- Check webhook endpoints if using webhooks
- Ensure you're using the correct keys (test vs live)

### Email Issues
- Verify Gmail app password is correct
- Check if 2FA is enabled
- Try a different email service if Gmail doesn't work

### Build Errors
- Check Node.js version (should be 18+)
- Verify all dependencies are installed
- Check for TypeScript errors

## Security Checklist

- [ ] Change default admin credentials
- [ ] Use strong JWT secret
- [ ] Use production Stripe keys
- [ ] Enable MongoDB authentication
- [ ] Restrict MongoDB IP whitelist
- [ ] Use HTTPS (automatic with Vercel)
- [ ] Review and update CORS settings if needed

## Monitoring

- Set up Vercel Analytics
- Monitor MongoDB Atlas metrics
- Set up error tracking (Sentry, etc.)
- Monitor Stripe dashboard for payments



