-- Create enum for user roles
CREATE TYPE user_role AS ENUM ('client', 'admin', 'developer');

-- Create quotes table for quote requests
CREATE TABLE public.quotes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  departure TEXT NOT NULL,
  destination TEXT NOT NULL,
  transport_mode TEXT NOT NULL,
  package_type TEXT,
  weight TEXT NOT NULL,
  dimensions TEXT,
  description TEXT,
  urgency TEXT,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Update profiles table to include role
ALTER TABLE public.profiles ADD COLUMN role user_role DEFAULT 'client';

-- Enable RLS on quotes table
ALTER TABLE public.quotes ENABLE ROW LEVEL SECURITY;

-- Create policies for quotes table
CREATE POLICY "Admins can view all quotes"
  ON public.quotes
  FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.user_id = auth.uid() AND profiles.role = 'admin'
  ));

CREATE POLICY "Anyone can insert quotes"
  ON public.quotes
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can update quotes"
  ON public.quotes
  FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.user_id = auth.uid() AND profiles.role = 'admin'
  ));

-- Create trigger for updating timestamps
CREATE TRIGGER update_quotes_updated_at
  BEFORE UPDATE ON public.quotes
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();