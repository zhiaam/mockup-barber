-- =========================================================
-- MODERN BARBERSHOP SUPABASE SCHEMA & SEED DATA
-- Run this script in your Supabase SQL Editor (Dashboard > SQL Editor)
-- =========================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. DROP EXISTING TABLES (IF RESETTING)
DROP TABLE IF EXISTS employees CASCADE;
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS appointments CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS barbers CASCADE;
DROP TABLE IF EXISTS services CASCADE;
DROP TABLE IF EXISTS contact_messages CASCADE;

-- 3. CREATE TABLES

-- Employees & Roles (admin / employee)
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'employee' CHECK (role IN ('admin', 'employee')),
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Services
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    duration TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    category TEXT DEFAULT 'Haircut',
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Barbers
CREATE TABLE barbers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    role TEXT DEFAULT 'Master Barber',
    bio TEXT,
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Appointments / Bookings
CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_name TEXT NOT NULL,
    service_price NUMERIC(10, 2) NOT NULL,
    barber_name TEXT NOT NULL,
    appointment_date TEXT NOT NULL,
    appointment_time TEXT NOT NULL,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    special_request TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Products
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    image_url TEXT NOT NULL,
    featured BOOLEAN DEFAULT false,
    stock INTEGER DEFAULT 50,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Orders
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    shipping_address TEXT NOT NULL,
    payment_method TEXT DEFAULT 'mock_card',
    subtotal NUMERIC(10, 2) NOT NULL,
    shipping_fee NUMERIC(10, 2) NOT NULL DEFAULT 10.00,
    total_amount NUMERIC(10, 2) NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'cancelled')),
    notes TEXT,
    items JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Order Items
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_name TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Contact Messages
CREATE TABLE contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE barbers ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Permissive CRUD Policies (Full Access for Anonymous & Authenticated App Users)
CREATE POLICY "Allow all on employees" ON employees FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on services" ON services FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on barbers" ON barbers FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on products" ON products FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on appointments" ON appointments FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on orders" ON orders FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on order items" ON order_items FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on contact messages" ON contact_messages FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- 5. SEED DATA

-- Appointed Admin & Staff Accounts
INSERT INTO employees (name, email, password, role, phone) VALUES
('Shop Administrator', 'admin@gmail.com', '12345678', 'admin', '+62 812-0000-0001'),
('Michael (Barber)', 'michael@barber.com', '12345678', 'employee', '+62 812-0000-0002'),
('Andrew (Barber)', 'andrew@barber.com', '12345678', 'employee', '+62 812-0000-0003');

-- Services
INSERT INTO services (name, duration, price, category, description) VALUES
('Classic Haircut', '45 Min', 25.00, 'Haircut', 'Traditional precision cut tailored to your facial structure and hair type.'),
('Skin Fade', '60 Min', 30.00, 'Haircut', 'Seamless taper fade with hot lather neck shave and finishing razor line.'),
('Beard Trim', '30 Min', 18.00, 'Beard', 'Sculpting, trimming, edging, and organic beard oil treatment.'),
('Hair Wash & Styling', '40 Min', 20.00, 'Haircut', 'Deep scalp cleanse, conditioning massage, blow-dry, and signature styling.'),
('Hot Towel Shave', '50 Min', 28.00, 'Shave', 'Traditional straight-razor shave with warm steam towels and soothing balms.'),
('Full Grooming Package', '90 Min', 55.00, 'Package', 'Haircut, beard sculpt, hot towel facial massage, and wash & style.');

-- Barbers
INSERT INTO barbers (name, role, bio) VALUES
('Michael', 'Master Barber', 'Specializes in classic scissor work and luxury beard craftsmanship with 10+ years experience.'),
('Andrew', 'Senior Stylist', 'Expert in modern fades, textured crops, and personalized modern hair design.'),
('James', 'Fade Specialist', 'Renowned for clean transitions, razor tapers, and sharp hairline detailing.'),
('Daniel', 'Grooming Expert', 'Master of traditional hot towel straight-razor shaves and facial grooming treatments.');

-- Products
INSERT INTO products (name, category, price, image_url, featured, stock, description) VALUES
('Matte Clay Pomade', 'Pomade', 24.00, '/assets/img/products/product1.jpg', true, 60, 'Medium-to-high hold with a completely natural, reworkable matte finish.'),
('Premium Hair Wax', 'Pomade', 20.00, '/assets/img/products/product2.jpg', false, 45, 'Versatile medium shine styling wax designed for structured or messy looks.'),
('Beard Oil Classic', 'Beard Care', 18.00, '/assets/img/products/product3.jpg', true, 80, 'Nourishing botanical blend with cedarwood, argan oil, and vitamin E.'),
('Hair Shampoo', 'Hair Care', 16.00, '/assets/img/products/product4.jpg', false, 50, 'Daily invigorating scalp shampoo with tea tree oil and peppermint.'),
('Professional Trimmer', 'Tools', 75.00, '/assets/img/products/product5.jpg', true, 25, 'Cordless ultra-precise zero-gap trimmer for surgical lines and fading.'),
('Styling Comb Kit', 'Tools', 14.00, '/assets/img/products/product6.jpg', false, 100, 'Anti-static carbon fiber professional barber comb collection.');
