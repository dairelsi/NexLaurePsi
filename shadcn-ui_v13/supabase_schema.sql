-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Patients Table
CREATE TABLE IF NOT EXISTS patients (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    status TEXT DEFAULT 'Active', -- 'Active', 'Inactive'
    history TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Appointments Table
CREATE TABLE IF NOT EXISTS appointments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    date TEXT NOT NULL, -- Storing as ISO string for simplicity in migration
    time TEXT NOT NULL,
    type TEXT NOT NULL, -- 'Therapy', 'Consultation', etc.
    status TEXT DEFAULT 'Scheduled', -- 'Scheduled', 'Completed', 'Cancelled'
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Transactions Table
CREATE TABLE IF NOT EXISTS transactions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    description TEXT NOT NULL,
    amount NUMERIC NOT NULL,
    type TEXT NOT NULL, -- 'income', 'expense'
    category TEXT NOT NULL,
    date TEXT NOT NULL, -- ISO string
    status TEXT DEFAULT 'Completed', -- 'Pending', 'Completed'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Clinical Notes Table
CREATE TABLE IF NOT EXISTS clinical_notes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    date TEXT NOT NULL, -- ISO string
    content TEXT NOT NULL,
    type TEXT NOT NULL, -- 'Evolução', 'Avaliação', 'Anamnese'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Row Level Security (RLS) Policies
-- For a simple MVP/Personal use, we allow public access or authenticated access.
-- Ideally, you would link this to auth.users. For now, we'll enable RLS but create open policies for simplicity 
-- assuming the user will secure the API keys or implement Auth later.
-- WARNING: In a real production app with multiple users, you MUST restrict rows to auth.uid()

ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinical_notes ENABLE ROW LEVEL SECURITY;

-- Policy: Allow all operations for now (Modify this when adding Authentication)
CREATE POLICY "Enable all access for all users" ON patients FOR ALL USING (true);
CREATE POLICY "Enable all access for all users" ON appointments FOR ALL USING (true);
CREATE POLICY "Enable all access for all users" ON transactions FOR ALL USING (true);
CREATE POLICY "Enable all access for all users" ON clinical_notes FOR ALL USING (true);