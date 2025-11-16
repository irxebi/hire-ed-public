-- Add major and degree columns to profiles table
ALTER TABLE public.profiles 
ADD COLUMN major TEXT,
ADD COLUMN degree TEXT;