-- ========== SUPABASE FULL SCHEMA START ========== --

-- 1. ENUMS
CREATE TYPE public.user_role AS ENUM ('client', 'lawyer', 'admin');
CREATE TYPE public.case_status AS ENUM ('pending', 'active', 'closed', 'cancelled');
CREATE TYPE public.appointment_status AS ENUM ('upcoming', 'completed', 'cancelled');
CREATE TYPE public.appointment_type AS ENUM ('consultation', 'court', 'meeting');

-- 2. TRIGGER FUNCTIONS
CREATE OR REPLACE FUNCTION public.update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Function to handle new user signups automagically
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (
    new.id,
    new.raw_user_meta_data->>'full_name',
    'client' -- default role for all new signups
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. TABLES (in order of dependencies)

-- PROFILES
CREATE TABLE public.profiles (
  id uuid references auth.users on delete cascade primary key,
  role public.user_role default 'client' not null,
  full_name text,
  avatar_url text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- CASES
CREATE TABLE public.cases (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.profiles(id) on delete cascade not null,
  lawyer_id uuid references public.profiles(id) on delete set null,
  subject text not null,
  description text,
  court text,
  status public.case_status default 'pending' not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- APPOINTMENTS
CREATE TABLE public.appointments (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.profiles(id) on delete cascade not null,
  lawyer_id uuid references public.profiles(id) on delete cascade,
  type public.appointment_type default 'consultation' not null,
  appointment_date timestamptz not null,
  location text,
  notes text,
  status public.appointment_status default 'upcoming' not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- 4. TRIGGERS
CREATE TRIGGER update_profiles_modtime BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE PROCEDURE public.update_modified_column();
CREATE TRIGGER update_cases_modtime BEFORE UPDATE ON public.cases FOR EACH ROW EXECUTE PROCEDURE public.update_modified_column();
CREATE TRIGGER update_appointments_modtime BEFORE UPDATE ON public.appointments FOR EACH ROW EXECUTE PROCEDURE public.update_modified_column();

-- Trigger for new auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 5. INDEXES
CREATE INDEX idx_cases_client ON public.cases(client_id);
CREATE INDEX idx_cases_lawyer ON public.cases(lawyer_id);
CREATE INDEX idx_cases_status ON public.cases(status);
CREATE INDEX idx_appointments_client ON public.appointments(client_id);
CREATE INDEX idx_appointments_lawyer ON public.appointments(lawyer_id);
CREATE INDEX idx_appointments_date ON public.appointments(appointment_date);

-- 6. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- 7. RLS POLICIES

-- Profiles
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Cases
CREATE POLICY "Users can view cases they are involved in" ON public.cases FOR SELECT USING (auth.uid() = client_id OR auth.uid() = lawyer_id);
CREATE POLICY "Clients can create cases" ON public.cases FOR INSERT WITH CHECK (auth.uid() = client_id);
CREATE POLICY "Involved users can update cases" ON public.cases FOR UPDATE USING (auth.uid() = client_id OR auth.uid() = lawyer_id);

-- Appointments
CREATE POLICY "Users can view appointments they are involved in" ON public.appointments FOR SELECT USING (auth.uid() = client_id OR auth.uid() = lawyer_id);
CREATE POLICY "Users can create appointments" ON public.appointments FOR INSERT WITH CHECK (auth.uid() = client_id OR auth.uid() = lawyer_id);
CREATE POLICY "Involved users can update appointments" ON public.appointments FOR UPDATE USING (auth.uid() = client_id OR auth.uid() = lawyer_id);

-- 8. STORAGE BUCKETS
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('documents', 'documents', false) ON CONFLICT (id) DO NOTHING;

-- 9. STORAGE BUCKET POLICIES

-- Avatars Bucket
CREATE POLICY "Avatar images are publicly accessible." ON storage.objects FOR SELECT USING (bucket_id = 'avatars');
CREATE POLICY "Users can upload their own avatar." ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can update their own avatar." ON storage.objects FOR UPDATE USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can delete their own avatar." ON storage.objects FOR DELETE USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Documents Bucket (Private)
CREATE POLICY "Users can view their own documents." ON storage.objects FOR SELECT USING (bucket_id = 'documents' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can upload their own documents." ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'documents' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can update their own documents." ON storage.objects FOR UPDATE USING (bucket_id = 'documents' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can delete their own documents." ON storage.objects FOR DELETE USING (bucket_id = 'documents' AND auth.uid()::text = (storage.foldername(name))[1]);

-- ========== SUPABASE FULL SCHEMA END ========== --
