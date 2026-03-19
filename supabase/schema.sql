-- ============================================
-- WashO — Supabase PostgreSQL Schema
-- Complete database setup with RLS, triggers, indexes, and seed data
-- Safe to re-run (uses IF NOT EXISTS / OR REPLACE)
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. USERS
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  phone TEXT UNIQUE NOT NULL,
  name TEXT,
  email TEXT,
  avatar_url TEXT,
  city TEXT DEFAULT 'Mumbai',
  referral_code TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 2. VEHICLES
-- ============================================
CREATE TABLE IF NOT EXISTS vehicles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  type TEXT CHECK (type IN ('car', 'bike')) NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  plate_number TEXT NOT NULL,
  color TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 3. SERVICES
-- ============================================
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  base_price INTEGER NOT NULL,
  duration_mins INTEGER NOT NULL,
  icon_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 4. EXPERTS
-- ============================================
CREATE TABLE IF NOT EXISTS experts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  city TEXT DEFAULT 'Mumbai',
  rating DECIMAL(2,1) DEFAULT 5.0,
  total_washes INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT TRUE,
  lat DECIMAL(10,7),
  lng DECIMAL(10,7),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 5. BOOKINGS
-- ============================================
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  vehicle_id UUID REFERENCES vehicles(id),
  service_id UUID REFERENCES services(id),
  package TEXT CHECK (package IN ('basic', 'premium', 'deep')) DEFAULT 'basic',
  address_text TEXT,
  lat DECIMAL(10,7),
  lng DECIMAL(10,7),
  scheduled_at TIMESTAMPTZ,
  amount INTEGER NOT NULL,
  status TEXT CHECK (status IN ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled')) DEFAULT 'pending',
  expert_id UUID REFERENCES experts(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 6. REVIEWS
-- ============================================
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  expert_id UUID REFERENCES experts(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 7. NOTIFICATIONS
-- ============================================
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  body TEXT,
  type TEXT CHECK (type IN ('booking', 'expert', 'promo', 'reward', 'reminder')) DEFAULT 'booking',
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 8. PROMO CODES
-- ============================================
CREATE TABLE IF NOT EXISTS promo_codes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  discount_percent INTEGER CHECK (discount_percent > 0 AND discount_percent <= 100) NOT NULL,
  max_uses INTEGER DEFAULT 100,
  used_count INTEGER DEFAULT 0,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================
-- INDEXES (IF NOT EXISTS)
-- ============================================
CREATE INDEX IF NOT EXISTS idx_vehicles_user ON vehicles(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_expert ON bookings(expert_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_scheduled ON bookings(scheduled_at);
CREATE INDEX IF NOT EXISTS idx_reviews_booking ON reviews(booking_id);
CREATE INDEX IF NOT EXISTS idx_reviews_expert ON reviews(expert_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(user_id, is_read);
CREATE INDEX IF NOT EXISTS idx_promo_codes_code ON promo_codes(code);
CREATE INDEX IF NOT EXISTS idx_experts_available ON experts(is_available, city);


-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE experts ENABLE ROW LEVEL SECURITY;
ALTER TABLE promo_codes ENABLE ROW LEVEL SECURITY;

-- Drop existing policies (safe re-run)
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;
DROP POLICY IF EXISTS "Users can view own vehicles" ON vehicles;
DROP POLICY IF EXISTS "Users can insert own vehicles" ON vehicles;
DROP POLICY IF EXISTS "Users can update own vehicles" ON vehicles;
DROP POLICY IF EXISTS "Users can delete own vehicles" ON vehicles;
DROP POLICY IF EXISTS "Users can view own bookings" ON bookings;
DROP POLICY IF EXISTS "Users can create bookings" ON bookings;
DROP POLICY IF EXISTS "Experts can view assigned bookings" ON bookings;
DROP POLICY IF EXISTS "Experts can update assigned bookings" ON bookings;
DROP POLICY IF EXISTS "Users can view own reviews" ON reviews;
DROP POLICY IF EXISTS "Users can create reviews" ON reviews;
DROP POLICY IF EXISTS "Users can view own notifications" ON notifications;
DROP POLICY IF EXISTS "Users can update own notifications" ON notifications;
DROP POLICY IF EXISTS "Anyone can view active services" ON services;
DROP POLICY IF EXISTS "Anyone can view experts" ON experts;
DROP POLICY IF EXISTS "Anyone can view valid promos" ON promo_codes;

-- Users: can read/update own profile
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- Vehicles: users can CRUD own vehicles
CREATE POLICY "Users can view own vehicles" ON vehicles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own vehicles" ON vehicles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own vehicles" ON vehicles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own vehicles" ON vehicles FOR DELETE USING (auth.uid() = user_id);

-- Bookings: users see own, experts see assigned
CREATE POLICY "Users can view own bookings" ON bookings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create bookings" ON bookings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Experts can view assigned bookings" ON bookings FOR SELECT USING (auth.uid() = expert_id);
CREATE POLICY "Experts can update assigned bookings" ON bookings FOR UPDATE USING (auth.uid() = expert_id);

-- Reviews: users can create and view own
CREATE POLICY "Users can view own reviews" ON reviews FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create reviews" ON reviews FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Notifications: users can view own
CREATE POLICY "Users can view own notifications" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own notifications" ON notifications FOR UPDATE USING (auth.uid() = user_id);

-- Services: everyone can read
CREATE POLICY "Anyone can view active services" ON services FOR SELECT USING (is_active = TRUE);

-- Experts: everyone can read
CREATE POLICY "Anyone can view experts" ON experts FOR SELECT USING (TRUE);

-- Promo codes: everyone can read valid ones
CREATE POLICY "Anyone can view valid promos" ON promo_codes FOR SELECT USING (expires_at > NOW() AND used_count < max_uses);


-- ============================================
-- TRIGGERS
-- ============================================

-- Auto-generate referral code on user creation
CREATE OR REPLACE FUNCTION generate_referral_code()
RETURNS TRIGGER AS $$
BEGIN
  NEW.referral_code := 'WASHO-' || UPPER(SUBSTRING(MD5(NEW.id::TEXT) FROM 1 FOR 6));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_user_referral ON users;
CREATE TRIGGER trg_user_referral
  BEFORE INSERT ON users
  FOR EACH ROW
  WHEN (NEW.referral_code IS NULL)
  EXECUTE FUNCTION generate_referral_code();

-- Update expert rating on new review
CREATE OR REPLACE FUNCTION update_expert_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE experts
  SET rating = (
    SELECT ROUND(AVG(rating)::NUMERIC, 1)
    FROM reviews
    WHERE expert_id = NEW.expert_id
  ),
  total_washes = (
    SELECT COUNT(*)
    FROM reviews
    WHERE expert_id = NEW.expert_id
  )
  WHERE id = NEW.expert_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_review_rating ON reviews;
CREATE TRIGGER trg_review_rating
  AFTER INSERT ON reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_expert_rating();


-- ============================================
-- SEED DATA (skip if already exists)
-- ============================================

INSERT INTO services (name, category, description, base_price, duration_mins)
SELECT * FROM (VALUES
  ('Basic Car Wash', 'car', 'Exterior hand wash with tire shine and window cleaning', 199, 45),
  ('Premium Car Wash', 'car', 'Interior + exterior wash with dashboard polish and air freshener', 399, 60),
  ('Bike Wash', 'bike', 'Full body wash with chain lubrication and tire shine', 99, 30),
  ('Deep Clean', 'car', 'Complete detailing with ceramic spray coat and odor removal', 799, 90)
) AS v(name, category, description, base_price, duration_mins)
WHERE NOT EXISTS (SELECT 1 FROM services LIMIT 1);

INSERT INTO promo_codes (code, discount_percent, max_uses, expires_at)
SELECT * FROM (VALUES
  ('WASHO50', 50, 1000, NOW() + INTERVAL '90 days'),
  ('FLASH30', 30, 500, NOW() + INTERVAL '7 days'),
  ('FIRST100', 100, 100, NOW() + INTERVAL '30 days')
) AS v(code, discount_percent, max_uses, expires_at)
WHERE NOT EXISTS (SELECT 1 FROM promo_codes LIMIT 1);

INSERT INTO experts (name, phone, city, rating, total_washes)
SELECT * FROM (VALUES
  ('Rajesh Kumar', '+919876543210', 'Mumbai', 4.8, 234),
  ('Suresh Patil', '+919876543211', 'Mumbai', 4.6, 189),
  ('Amit Sharma', '+919876543212', 'Delhi', 4.9, 312)
) AS v(name, phone, city, rating, total_washes)
WHERE NOT EXISTS (SELECT 1 FROM experts LIMIT 1);
