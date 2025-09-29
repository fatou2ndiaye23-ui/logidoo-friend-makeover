-- Ensure the user_role enum includes all necessary roles
DO $$ 
BEGIN
    -- Check if the enum exists and has the correct values
    IF EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
        -- Add developer role if it doesn't exist
        BEGIN
            ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'developer';
        EXCEPTION
            WHEN duplicate_object THEN NULL;
        END;
    ELSE
        -- Create the enum if it doesn't exist
        CREATE TYPE user_role AS ENUM ('admin', 'client', 'developer');
    END IF;
END $$;

-- Update developer user role (in case the previous migration failed)
UPDATE public.profiles 
SET role = 'developer'::user_role  
WHERE user_id = (SELECT id FROM auth.users WHERE email = 'dev@terangalogix.com');