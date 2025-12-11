-- Make phone column nullable since we're using email signup
ALTER TABLE public.profiles ALTER COLUMN phone DROP NOT NULL;

-- Set default empty string for phone
ALTER TABLE public.profiles ALTER COLUMN phone SET DEFAULT '';

-- Update the trigger to handle email signup properly
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, phone, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.phone, ''),
    NEW.raw_user_meta_data ->> 'full_name'
  );
  -- Also add default user role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  RETURN NEW;
END;
$$;