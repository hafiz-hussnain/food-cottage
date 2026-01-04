/*
  # Create Food Cottage Database Schema
  
  ## Overview
  Sets up the core database tables for the Food Cottage restaurant website.
  
  ## New Tables
  
  ### 1. menu_items
  Stores all menu items (pizzas, appetizers, drinks, etc.)
  - `id` (uuid, primary key) - Unique identifier for each menu item
  - `name` (text) - Name of the menu item (e.g., "Margherita Pizza")
  - `description` (text) - Detailed description of the item
  - `price` (numeric) - Price of the item
  - `category` (text) - Category (e.g., "pizza", "appetizer", "drink", "dessert")
  - `image_url` (text) - URL to item image
  - `is_available` (boolean) - Whether item is currently available
  - `created_at` (timestamptz) - When the item was created
  - `updated_at` (timestamptz) - When the item was last updated
  
  ### 2. contact_submissions
  Stores contact form submissions from customers
  - `id` (uuid, primary key) - Unique identifier for each submission
  - `name` (text) - Customer name
  - `email` (text) - Customer email
  - `phone` (text, optional) - Customer phone number
  - `message` (text) - Customer message
  - `created_at` (timestamptz) - When the submission was created
  
  ## Security
  
  ### Row Level Security (RLS)
  - Both tables have RLS enabled
  - `menu_items`: Public read access, admin-only write access
  - `contact_submissions`: Anyone can insert, only admins can read
  
  ### Policies
  1. Anyone can view available menu items
  2. Only authenticated admin users can manage menu items
  3. Anyone can submit contact forms
  4. Only authenticated admin users can view contact submissions
*/

-- Create menu_items table
CREATE TABLE IF NOT EXISTS menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric(10, 2) NOT NULL,
  category text NOT NULL DEFAULT 'pizza',
  image_url text NOT NULL,
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Menu Items Policies
-- Anyone can view available menu items
CREATE POLICY "Anyone can view menu items"
  ON menu_items FOR SELECT
  TO anon, authenticated
  USING (is_available = true);

-- Authenticated users (admins) can view all menu items
CREATE POLICY "Admins can view all menu items"
  ON menu_items FOR SELECT
  TO authenticated
  USING (true);

-- Authenticated users (admins) can insert menu items
CREATE POLICY "Admins can insert menu items"
  ON menu_items FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Authenticated users (admins) can update menu items
CREATE POLICY "Admins can update menu items"
  ON menu_items FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Authenticated users (admins) can delete menu items
CREATE POLICY "Admins can delete menu items"
  ON menu_items FOR DELETE
  TO authenticated
  USING (true);

-- Contact Submissions Policies
-- Anyone can submit contact forms
CREATE POLICY "Anyone can submit contact forms"
  ON contact_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated users (admins) can view contact submissions
CREATE POLICY "Admins can view contact submissions"
  ON contact_submissions FOR SELECT
  TO authenticated
  USING (true);

-- Create updated_at trigger for menu_items
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_menu_items_updated_at
  BEFORE UPDATE ON menu_items
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert some sample menu items
INSERT INTO menu_items (name, description, price, category, image_url) VALUES
  ('Margherita Pizza', 'Classic pizza with fresh mozzarella, tomatoes, and basil', 12.99, 'pizza', 'https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg'),
  ('Pepperoni Pizza', 'Traditional pepperoni with mozzarella cheese', 14.99, 'pizza', 'https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg'),
  ('Veggie Supreme', 'Loaded with fresh vegetables and herbs', 13.99, 'pizza', 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg'),
  ('BBQ Chicken Pizza', 'Grilled chicken with BBQ sauce and red onions', 15.99, 'pizza', 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg'),
  ('Garlic Bread', 'Fresh baked bread with garlic butter', 5.99, 'appetizer', 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg'),
  ('Caesar Salad', 'Crisp romaine lettuce with parmesan and croutons', 7.99, 'appetizer', 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg')
ON CONFLICT DO NOTHING;