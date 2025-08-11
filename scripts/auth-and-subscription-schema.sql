-- Enhanced authentication and subscription schema

-- Update users table for NextAuth compatibility
ALTER TABLE users ADD COLUMN IF NOT EXISTS name TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS image TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS email_verified TIMESTAMP WITH TIME ZONE;

-- Create accounts table for NextAuth
CREATE TABLE IF NOT EXISTS accounts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  provider TEXT NOT NULL,
  provider_account_id TEXT NOT NULL,
  refresh_token TEXT,
  access_token TEXT,
  expires_at INTEGER,
  token_type TEXT,
  scope TEXT,
  id_token TEXT,
  session_state TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(provider, provider_account_id)
);

-- Create sessions table for NextAuth
CREATE TABLE IF NOT EXISTS sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_token TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  expires TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create verification_tokens table for NextAuth
CREATE TABLE IF NOT EXISTS verification_tokens (
  identifier TEXT NOT NULL,
  token TEXT UNIQUE NOT NULL,
  expires TIMESTAMP WITH TIME ZONE NOT NULL,
  PRIMARY KEY (identifier, token)
);

-- Create subscription plans table
CREATE TABLE IF NOT EXISTS subscription_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price INTEGER NOT NULL, -- Price in cents
  billing_period TEXT NOT NULL CHECK (billing_period IN ('month', 'year', 'one_time')),
  features JSONB,
  stripe_price_id TEXT,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user subscriptions table
CREATE TABLE IF NOT EXISTS user_subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  plan_id UUID REFERENCES subscription_plans(id),
  stripe_subscription_id TEXT UNIQUE,
  stripe_customer_id TEXT,
  status TEXT NOT NULL CHECK (status IN ('active', 'canceled', 'incomplete', 'incomplete_expired', 'past_due', 'trialing', 'unpaid')),
  current_period_start TIMESTAMP WITH TIME ZONE,
  current_period_end TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create templates table for categorization
CREATE TABLE IF NOT EXISTS templates (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL CHECK (category IN ('free', 'premium')),
  preview_image TEXT,
  price INTEGER DEFAULT 0, -- Price in cents for individual purchase
  stripe_price_id TEXT, -- For individual template purchases
  required_plan TEXT, -- Which subscription plan includes this template
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user template purchases table
CREATE TABLE IF NOT EXISTS user_template_purchases (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  template_id TEXT REFERENCES templates(id),
  stripe_payment_intent_id TEXT UNIQUE,
  amount INTEGER NOT NULL,
  purchased_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, template_id)
);

-- Create guest sessions table for temporary data
CREATE TABLE IF NOT EXISTS guest_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_token TEXT UNIQUE NOT NULL,
  portfolio_data JSONB,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on new tables
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE verification_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_template_purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE guest_sessions ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own accounts" ON accounts FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can view their own sessions" ON sessions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Anyone can view active subscription plans" ON subscription_plans FOR SELECT USING (active = true);
CREATE POLICY "Users can view their own subscriptions" ON user_subscriptions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Anyone can view active templates" ON templates FOR SELECT USING (active = true);
CREATE POLICY "Users can view their own purchases" ON user_template_purchases FOR ALL USING (auth.uid() = user_id);

-- Insert default subscription plans
INSERT INTO subscription_plans (name, description, price, billing_period, features, stripe_price_id) VALUES
('Free', 'Basic templates and limited deployments', 0, 'month', '{"templates": ["basic", "minimalist1", "minimalist2"], "deployments_per_month": 3}', null),
('Pro', 'Access to all premium templates', 999, 'month', '{"templates": "all", "deployments_per_month": -1, "custom_domain": true, "analytics": true}', null),
('Lifetime', 'One-time payment for all templates', 4999, 'one_time', '{"templates": "all", "deployments_per_month": -1, "custom_domain": true, "analytics": true, "lifetime_updates": true}', null)
ON CONFLICT DO NOTHING;

-- Insert template categories
INSERT INTO templates (id, name, description, category, price) VALUES
-- Free templates
('basic', 'Basic Template', 'Simple and clean portfolio template', 'free', 0),
('minimalist1', 'Minimalist 1', 'Clean minimalist design', 'free', 0),
('minimalist2', 'Minimalist 2', 'Another minimalist variant', 'free', 0),

-- Premium templates
('circular', 'Circular Portfolio', 'Creative circular design', 'premium', 999),
('developer', 'Developer Portfolio', 'Perfect for developers', 'premium', 999),
('editorial', 'Editorial Portfolio', 'Magazine-style layout', 'premium', 1499),
('floating-islands', 'Floating Islands', 'Creative floating design', 'premium', 1999),
('geometric', 'Geometric Portfolio', 'Modern geometric design', 'premium', 1499),
('glitch-dark', 'Glitch Dark', 'Dark theme with glitch effects', 'premium', 1999),
('glitch-dark-v2', 'Glitch Dark V2', 'Enhanced glitch effects', 'premium', 1999),
('magnetic', 'Magnetic Portfolio', 'Interactive magnetic effects', 'premium', 2499),
('minimalist-classy', 'Minimalist Classy', 'Elegant minimalist design', 'premium', 1299),
('minimalist-classy-v2', 'Minimalist Classy V2', 'Enhanced classy design', 'premium', 1299),
('minimalist-classy-v3', 'Minimalist Classy V3', 'Third variant of classy design', 'premium', 1299),
('minimalist-classy-v4', 'Minimalist Classy V4', 'Fourth variant of classy design', 'premium', 1299),
('minimalist-elegance', 'Minimalist Elegance', 'Elegant and refined', 'premium', 1499),
('modern-classy-v5', 'Modern Classy V5', 'Modern professional design', 'premium', 1999),
('morphing', 'Morphing Portfolio', 'Dynamic morphing animations', 'premium', 2999),
('origami', 'Origami Portfolio', 'Paper-inspired design', 'premium', 1999),
('osama-modern', 'Osama Modern', 'Contemporary modern style', 'premium', 1499),
('sphere', 'Sphere Portfolio', '3D sphere interactions', 'premium', 2999),
('stacked', 'Stacked Portfolio', 'Layered stacked design', 'premium', 1299),
('terminal', 'Terminal Portfolio', 'Developer terminal theme', 'premium', 1999)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  category = EXCLUDED.category,
  price = EXCLUDED.price;