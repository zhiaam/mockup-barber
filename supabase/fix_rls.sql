-- =========================================================================
-- BARBERSHOP SUPABASE FIX: TABLES & ROW LEVEL SECURITY (RLS) PERMISSIONS
-- Run this in your Supabase Dashboard: SQL Editor -> New Query -> Run
-- =========================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create missing tables if they do not exist

-- Employees (Admin & Staff)
CREATE TABLE IF NOT EXISTS public.employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'employee' CHECK (role IN ('admin', 'employee')),
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Services (Haircuts, Beards, Shaves, Packages)
CREATE TABLE IF NOT EXISTS public.services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    duration TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    category TEXT DEFAULT 'Haircut',
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Products (Inventory / Store)
CREATE TABLE IF NOT EXISTS public.products (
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

-- Appointments / Bookings
CREATE TABLE IF NOT EXISTS public.appointments (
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

-- Orders
CREATE TABLE IF NOT EXISTS public.orders (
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
CREATE TABLE IF NOT EXISTS public.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
    product_name TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Barbers
CREATE TABLE IF NOT EXISTS public.barbers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    role TEXT DEFAULT 'Master Barber',
    bio TEXT,
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Contact Messages
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. ENABLE ROW LEVEL SECURITY
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.barbers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- 4. DROP OLD RESTRICTIVE POLICIES
DROP POLICY IF EXISTS "Allow read on employees" ON public.employees;
DROP POLICY IF EXISTS "Allow manage employees" ON public.employees;
DROP POLICY IF EXISTS "Allow all on employees" ON public.employees;

DROP POLICY IF EXISTS "Public can view services" ON public.services;
DROP POLICY IF EXISTS "Manage services" ON public.services;
DROP POLICY IF EXISTS "Allow all on services" ON public.services;

DROP POLICY IF EXISTS "Public can view products" ON public.products;
DROP POLICY IF EXISTS "Manage products" ON public.products;
DROP POLICY IF EXISTS "Allow all on products" ON public.products;

DROP POLICY IF EXISTS "Public can view appointments" ON public.appointments;
DROP POLICY IF EXISTS "Public can book appointment" ON public.appointments;
DROP POLICY IF EXISTS "Manage appointments" ON public.appointments;
DROP POLICY IF EXISTS "Allow all on appointments" ON public.appointments;

DROP POLICY IF EXISTS "Public can view orders" ON public.orders;
DROP POLICY IF EXISTS "Public can create orders" ON public.orders;
DROP POLICY IF EXISTS "Manage orders" ON public.orders;
DROP POLICY IF EXISTS "Allow all on orders" ON public.orders;

DROP POLICY IF EXISTS "Public can view order items" ON public.order_items;
DROP POLICY IF EXISTS "Public can insert order items" ON public.order_items;
DROP POLICY IF EXISTS "Manage order items" ON public.order_items;
DROP POLICY IF EXISTS "Allow all on order items" ON public.order_items;

DROP POLICY IF EXISTS "Public can view barbers" ON public.barbers;
DROP POLICY IF EXISTS "Manage barbers" ON public.barbers;
DROP POLICY IF EXISTS "Allow all on barbers" ON public.barbers;

DROP POLICY IF EXISTS "Public can send message" ON public.contact_messages;
DROP POLICY IF EXISTS "Manage contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Allow all on contact messages" ON public.contact_messages;

-- 5. CREATE CLEAN PERMISSIVE POLICIES (Full CRUD with WITH CHECK)
CREATE POLICY "Allow all on employees" ON public.employees FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on services" ON public.services FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on products" ON public.products FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on appointments" ON public.appointments FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on orders" ON public.orders FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on order items" ON public.order_items FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on barbers" ON public.barbers FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on contact messages" ON public.contact_messages FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- 6. ENSURE DEFAULT ADMIN AND STAFF ACCOUNT EXIST
INSERT INTO public.employees (name, email, password, role, phone)
VALUES ('Shop Administrator', 'admin@gmail.com', '12345678', 'admin', '+62 812-0000-0001')
ON CONFLICT (email) DO NOTHING;

INSERT INTO public.employees (name, email, password, role, phone)
VALUES ('Michael (Barber)', 'michael@barber.com', '12345678', 'employee', '+62 812-0000-0002')
ON CONFLICT (email) DO NOTHING;
