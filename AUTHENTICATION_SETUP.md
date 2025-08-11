# Authentication & Monetization Setup Guide

This guide covers setting up the complete authentication and monetization system for the LinkedIn Portfolio application.

## 🚀 Quick Setup Summary

✅ **Completed Features:**
- Supabase authentication with Google/GitHub OAuth and email/password
- Guest mode with PDF upload and template preview
- Template categorization (3 free, 20+ premium templates)
- Stripe integration for payments and subscriptions
- Deployment restrictions for guest users
- Conditional data storage based on authentication
- Complete pricing plans and template purchase system

## 📋 Setup Checklist

### 1. Database Schema Setup

Run the SQL script to create all necessary tables:

```bash
# Apply the database schema
psql -h <your-supabase-host> -U postgres -d postgres < scripts/auth-and-subscription-schema.sql
```

**OR** Run this in your Supabase SQL Editor:
```sql
-- Copy and paste the contents of scripts/auth-and-subscription-schema.sql
```

### 2. Environment Variables

Add these environment variables to your `.env.local`:

```env
# Existing Supabase variables
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Stripe Price IDs (create these in Stripe Dashboard)
NEXT_PUBLIC_STRIPE_PRO_PRICE_ID=price_...
NEXT_PUBLIC_STRIPE_LIFETIME_PRICE_ID=price_...

# Application
NEXT_PUBLIC_BASE_URL=http://localhost:3004
```

### 3. Supabase Auth Configuration

1. **Enable Auth Providers** in Supabase Dashboard:
   - Go to Authentication > Providers
   - Enable Google OAuth (add Client ID and Secret)
   - Enable GitHub OAuth (add Client ID and Secret)
   - Configure redirect URLs: `http://localhost:3004/auth/callback`

2. **Update RLS Policies** (already included in schema):
   - Users can only access their own data
   - Public access to subscription plans and templates
   - Guest users have no database access

### 4. Stripe Configuration

1. **Create Products and Prices**:
   ```bash
   # Pro Monthly Subscription
   stripe products create --name="Pro Plan" --description="Access to all premium templates"
   stripe prices create --product=prod_xxx --unit-amount=999 --currency=usd --recurring=month

   # Lifetime Plan
   stripe products create --name="Lifetime Access" --description="One-time payment for lifetime access"
   stripe prices create --product=prod_xxx --unit-amount=4999 --currency=usd

   # Individual Templates (repeat for each)
   stripe products create --name="Circular Portfolio Template" --description="Premium circular design template"
   stripe prices create --product=prod_xxx --unit-amount=999 --currency=usd
   ```

2. **Set up Webhooks**:
   - Endpoint: `https://yourdomain.com/api/stripe/webhook`
   - Events to listen for:
     - `checkout.session.completed`
     - `customer.subscription.created`
     - `customer.subscription.updated` 
     - `customer.subscription.deleted`
     - `invoice.payment_succeeded`
     - `invoice.payment_failed`

### 5. Update Database with Stripe Price IDs

After creating Stripe prices, update the database:

```sql
-- Update subscription plans with Stripe price IDs
UPDATE subscription_plans 
SET stripe_price_id = 'price_pro_monthly_id' 
WHERE name = 'Pro';

UPDATE subscription_plans 
SET stripe_price_id = 'price_lifetime_id' 
WHERE name = 'Lifetime';

-- Update templates with individual price IDs
UPDATE templates 
SET stripe_price_id = 'price_circular_id' 
WHERE id = 'circular';

-- Repeat for other premium templates...
```

## 🎯 Feature Overview

### Authentication System
- **Guest Mode**: Full PDF upload and template preview without account
- **User Registration**: Email/password and OAuth (Google, GitHub)
- **Session Management**: Persistent sessions with Supabase Auth
- **User Profiles**: Basic user information and subscription status

### Monetization Strategy
- **Free Tier**: 3 basic templates, 3 deployments/month
- **Pro Plan**: $9.99/month - All templates, unlimited deployments
- **Lifetime Plan**: $49.99 - One-time payment, lifetime access
- **Individual Templates**: $9.99-$29.99 per template

### Template Access Control
```javascript
// Free templates (always accessible)
- basic
- minimalist1  
- minimalist2

// Premium templates (require subscription or individual purchase)
- circular ($9.99)
- developer ($9.99)
- editorial ($14.99)
- floating-islands ($19.99)
- geometric ($14.99)
- glitch-dark ($19.99)
- magnetic ($24.99)
- morphing ($29.99)
- sphere ($29.99)
- terminal ($19.99)
// ... and more
```

### Deployment Restrictions
- **Guest Users**: Cannot deploy (redirected to sign up)
- **Free Users**: 3 deployments per month
- **Pro/Lifetime Users**: Unlimited deployments

### Data Storage Policy
- **Guest Users**: Portfolio data stored in localStorage only
- **Authenticated Users**: Portfolio data saved to Supabase database
- **Privacy**: Users only access their own portfolios

## 🧪 Testing the System

### 1. Guest Mode Testing
```bash
# 1. Visit http://localhost:3004
# 2. Click "Try Free" (should show guest mode notice)
# 3. Upload PDF - should work
# 4. Preview templates - should work for all
# 5. Try to deploy - should be blocked with upgrade prompt
```

### 2. Authentication Testing
```bash
# 1. Sign up with email/password
# 2. Try OAuth with Google/GitHub
# 3. Check database for user creation
# 4. Test session persistence across browser refresh
```

### 3. Payment Testing
```bash
# 1. Use Stripe test card: 4242 4242 4242 4242
# 2. Test Pro subscription checkout
# 3. Test individual template purchase
# 4. Verify webhook handling in logs
# 5. Check database for subscription/purchase records
```

## 🔧 Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Check database connection
npm run db:check

# Test Stripe webhooks locally
stripe listen --forward-to localhost:3004/api/stripe/webhook

# Run type checking
npm run type-check
```

## 📁 New Files Created

```
├── components/
│   ├── TemplateGallery.jsx       # Premium/free template gallery
│   └── PricingPlans.jsx          # Subscription pricing page
├── contexts/
│   └── AuthContext.js            # Authentication state management
├── lib/
│   ├── auth.js                   # NextAuth configuration (optional)
│   └── stripe.js                 # Stripe helper functions
├── pages/
│   ├── api/
│   │   └── stripe/
│   │       ├── create-checkout-session.js  # Stripe checkout
│   │       └── webhook.js                  # Stripe webhooks
│   ├── auth/
│   │   ├── signin.js             # Sign in page
│   │   ├── signup.js             # Sign up page
│   │   └── callback.js           # OAuth callback
│   └── payment/
│       ├── success.js            # Payment success page
│       └── canceled.js           # Payment canceled page
├── scripts/
│   └── auth-and-subscription-schema.sql   # Complete database schema
└── AUTHENTICATION_SETUP.md       # This setup guide
```

## 🐛 Troubleshooting

### Common Issues

1. **Authentication not working**:
   - Check Supabase auth configuration
   - Verify OAuth provider settings
   - Check redirect URLs

2. **Stripe payments failing**:
   - Verify webhook endpoint is accessible
   - Check Stripe price IDs in environment variables
   - Test with Stripe CLI locally

3. **Database errors**:
   - Run the schema migration script
   - Check RLS policies are applied
   - Verify Supabase service role key

4. **Guest mode not working**:
   - Clear localStorage and cookies
   - Check AuthContext implementation
   - Verify API endpoints handle guest users

### Support

For issues or questions:
- Check the browser console for errors
- Review server logs for API issues
- Test with Stripe's test mode first
- Verify environment variables are loaded

## 🚀 Deployment Considerations

Before going live:

1. **Switch Stripe to live mode**
2. **Update OAuth redirect URLs** for production domain
3. **Set production environment variables**
4. **Test the complete user flow** in production
5. **Set up monitoring** for webhooks and payments
6. **Configure email templates** in Supabase Auth

The system is now ready for production use with full authentication, guest mode, and monetization capabilities!