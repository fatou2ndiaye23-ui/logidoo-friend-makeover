-- Create test users with different roles

-- Insert client user
INSERT INTO auth.users (
    id,
    instance_id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    recovery_token
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'client@terangalogix.com',
    crypt('client123', gen_salt('bf')),
    now(),
    '{"provider":"email","providers":["email"]}',
    '{"first_name":"Jean","last_name":"Dupont","company":"Transport SA","phone":"+221771234567"}',
    now(),
    now(),
    '',
    ''
);

-- Insert developer user  
INSERT INTO auth.users (
    id,
    instance_id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    recovery_token
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'dev@terangalogix.com',
    crypt('dev123', gen_salt('bf')),
    now(),
    '{"provider":"email","providers":["email"]}',
    '{"first_name":"Marie","last_name":"Diallo","company":"TechCorp","phone":"+221772345678"}',
    now(),
    now(),
    '',
    ''
);

-- Create profiles for the users (will be handled by the trigger automatically)
-- But we need to update the roles manually

-- Update client user role
UPDATE public.profiles 
SET role = 'client'::user_role
WHERE user_id = (SELECT id FROM auth.users WHERE email = 'client@terangalogix.com');

-- Update developer user role
UPDATE public.profiles 
SET role = 'developer'::user_role  
WHERE user_id = (SELECT id FROM auth.users WHERE email = 'dev@terangalogix.com');

-- Add developer role to enum if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
        CREATE TYPE user_role AS ENUM ('admin', 'client', 'developer');
    ELSE
        BEGIN
            ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'developer';
        EXCEPTION
            WHEN duplicate_object THEN NULL;
        END;
    END IF;
END $$;