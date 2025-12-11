-- Create categories table for admin to manage
CREATE TABLE public.categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  name_hi TEXT,
  name_ur TEXT,
  icon TEXT NOT NULL DEFAULT '📦',
  is_active BOOLEAN NOT NULL DEFAULT true,
  requires_prescription BOOLEAN NOT NULL DEFAULT false,
  requires_terms BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS for categories
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

-- Everyone can view active categories
CREATE POLICY "Anyone can view active categories"
ON public.categories
FOR SELECT
USING (is_active = true);

-- Only admins can manage categories
CREATE POLICY "Admins can manage categories"
ON public.categories
FOR ALL
USING (has_role(auth.uid(), 'admin'));

-- Add rider_phone column to orders for tracking
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS rider_phone TEXT;

-- Add category column to orders
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS category TEXT;

-- Add prescription_url column for medicine orders
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS prescription_url TEXT;

-- Add payer_name column for prepaid orders
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS payer_name TEXT;

-- Create storage bucket for prescriptions
INSERT INTO storage.buckets (id, name, public)
VALUES ('prescriptions', 'prescriptions', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for prescriptions
CREATE POLICY "Authenticated users can upload prescriptions"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'prescriptions' AND auth.uid() IS NOT NULL);

CREATE POLICY "Anyone can view prescriptions"
ON storage.objects
FOR SELECT
USING (bucket_id = 'prescriptions');

-- Insert default categories
INSERT INTO public.categories (name, name_hi, name_ur, icon, requires_terms, requires_prescription)
VALUES 
  ('Food', 'खाना', 'کھانا', '🍕', false, false),
  ('Grocery', 'किराना', 'کرانا', '🛒', false, false),
  ('Medicine', 'दवाई', 'دوائی', '💊', true, true),
  ('Cosmetics', 'कॉस्मेटिक्स', 'کاسمیٹکس', '💄', false, false),
  ('Sweets', 'मिठाई', 'مٹھائی', '🍬', false, false),
  ('Fruits', 'फल', 'پھل', '🍎', false, false),
  ('Vegetables', 'सब्जियां', 'سبزیاں', '🥬', false, false),
  ('Others', 'अन्य', 'دیگر', '📦', false, false);

-- Create trigger for categories updated_at
CREATE TRIGGER update_categories_updated_at
BEFORE UPDATE ON public.categories
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime for categories
ALTER PUBLICATION supabase_realtime ADD TABLE public.categories;