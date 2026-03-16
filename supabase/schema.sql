-- ============================================================
-- Halleyx Custom Dashboard Builder — Supabase Schema
-- Paste this entire file into the Supabase SQL Editor and Run.
-- ============================================================

-- 1. Orders table
CREATE TABLE IF NOT EXISTS orders (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id       TEXT UNIQUE NOT NULL,
  first_name     TEXT NOT NULL,
  last_name      TEXT NOT NULL,
  email          TEXT NOT NULL,
  phone          TEXT NOT NULL,
  street_address TEXT NOT NULL,
  city           TEXT NOT NULL,
  state          TEXT NOT NULL,
  postal_code    TEXT NOT NULL,
  country        TEXT NOT NULL,
  product        TEXT NOT NULL,
  quantity       INTEGER NOT NULL DEFAULT 1,
  unit_price     NUMERIC(10,2) NOT NULL,
  total_amount   NUMERIC(10,2) NOT NULL,
  status         TEXT NOT NULL DEFAULT 'Pending',
  created_by     TEXT NOT NULL,
  order_date     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Dashboard layouts table
CREATE TABLE IF NOT EXISTS dashboard_layouts (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  layout    JSONB NOT NULL,
  saved_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Enable Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE dashboard_layouts ENABLE ROW LEVEL SECURITY;

-- 4. Allow ALL operations for anonymous users
CREATE POLICY "Allow anon select on orders"
  ON orders FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow anon insert on orders"
  ON orders FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anon update on orders"
  ON orders FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow anon delete on orders"
  ON orders FOR DELETE
  TO anon
  USING (true);

CREATE POLICY "Allow anon select on dashboard_layouts"
  ON dashboard_layouts FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow anon insert on dashboard_layouts"
  ON dashboard_layouts FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anon update on dashboard_layouts"
  ON dashboard_layouts FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow anon delete on dashboard_layouts"
  ON dashboard_layouts FOR DELETE
  TO anon
  USING (true);
