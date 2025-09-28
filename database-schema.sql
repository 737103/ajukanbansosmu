-- Database schema for Bansos Application
-- Run this in your Supabase SQL editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create warga_users table
CREATE TABLE IF NOT EXISTS warga_users (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    nik VARCHAR(16) UNIQUE NOT NULL,
    kk VARCHAR(16) UNIQUE NOT NULL,
    rt VARCHAR(4) NOT NULL,
    rw VARCHAR(4) NOT NULL,
    wa VARCHAR(20) NOT NULL,
    nama VARCHAR(255) NOT NULL,
    alamat TEXT NOT NULL,
    password VARCHAR(255) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create bansos_applications table
CREATE TABLE IF NOT EXISTS bansos_applications (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    nik VARCHAR(16) NOT NULL,
    nama VARCHAR(255) NOT NULL,
    kategori VARCHAR(100) NOT NULL,
    deskripsi TEXT NOT NULL,
    ktp_data_url TEXT NOT NULL,
    kk_data_url TEXT NOT NULL,
    rumah_depan_data_url TEXT NOT NULL,
    rumah_dalam_data_url TEXT NOT NULL,
    selfie_data_url TEXT NOT NULL,
    location JSONB NOT NULL,
    status VARCHAR(20) DEFAULT 'diajukan' CHECK (status IN ('diajukan', 'diproses', 'diterima', 'ditolak')),
    reject_reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    FOREIGN KEY (nik) REFERENCES warga_users(nik) ON DELETE CASCADE
);

-- Create sanggahan_items table
CREATE TABLE IF NOT EXISTS sanggahan_items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    pengaju_nik VARCHAR(16) NOT NULL,
    target_nik VARCHAR(16) NOT NULL,
    alasan TEXT NOT NULL,
    bukti_data_url TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'diterima', 'ditolak', 'diproses')),
    admin_response TEXT,
    admin_action_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    FOREIGN KEY (pengaju_nik) REFERENCES warga_users(nik) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_warga_users_nik ON warga_users(nik);
CREATE INDEX IF NOT EXISTS idx_warga_users_status ON warga_users(status);
CREATE INDEX IF NOT EXISTS idx_bansos_applications_nik ON bansos_applications(nik);
CREATE INDEX IF NOT EXISTS idx_bansos_applications_status ON bansos_applications(status);
CREATE INDEX IF NOT EXISTS idx_sanggahan_items_pengaju ON sanggahan_items(pengaju_nik);
CREATE INDEX IF NOT EXISTS idx_sanggahan_items_target ON sanggahan_items(target_nik);
CREATE INDEX IF NOT EXISTS idx_sanggahan_items_status ON sanggahan_items(status);

-- Insert default admin user
INSERT INTO admin_users (username, password) 
VALUES ('admin', 'barsel123')
ON CONFLICT (username) DO NOTHING;

-- Enable Row Level Security (RLS)
ALTER TABLE warga_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE bansos_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE sanggahan_items ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for warga_users
CREATE POLICY "Warga can view own data" ON warga_users
    FOR SELECT USING (nik = current_setting('app.current_user_nik', true));

CREATE POLICY "Admin can view all warga" ON warga_users
    FOR SELECT USING (current_setting('app.current_user_role', true) = 'admin');

CREATE POLICY "Admin can update warga" ON warga_users
    FOR UPDATE USING (current_setting('app.current_user_role', true) = 'admin');

CREATE POLICY "Admin can delete warga" ON warga_users
    FOR DELETE USING (current_setting('app.current_user_role', true) = 'admin');

-- Create RLS policies for admin_users
CREATE POLICY "Admin can view own data" ON admin_users
    FOR SELECT USING (username = current_setting('app.current_user_id', true));

CREATE POLICY "Admin can update own data" ON admin_users
    FOR UPDATE USING (username = current_setting('app.current_user_id', true));

-- Create RLS policies for bansos_applications
CREATE POLICY "Warga can view own bansos" ON bansos_applications
    FOR SELECT USING (nik = current_setting('app.current_user_nik', true));

CREATE POLICY "Admin can view all bansos" ON bansos_applications
    FOR SELECT USING (current_setting('app.current_user_role', true) = 'admin');

CREATE POLICY "Warga can insert own bansos" ON bansos_applications
    FOR INSERT WITH CHECK (nik = current_setting('app.current_user_nik', true));

CREATE POLICY "Warga can update own bansos" ON bansos_applications
    FOR UPDATE USING (nik = current_setting('app.current_user_nik', true));

CREATE POLICY "Warga can delete own bansos" ON bansos_applications
    FOR DELETE USING (nik = current_setting('app.current_user_nik', true));

CREATE POLICY "Admin can update all bansos" ON bansos_applications
    FOR UPDATE USING (current_setting('app.current_user_role', true) = 'admin');

-- Create RLS policies for sanggahan_items
CREATE POLICY "Warga can view own sanggahan" ON sanggahan_items
    FOR SELECT USING (pengaju_nik = current_setting('app.current_user_nik', true));

CREATE POLICY "Admin can view all sanggahan" ON sanggahan_items
    FOR SELECT USING (current_setting('app.current_user_role', true) = 'admin');

CREATE POLICY "Warga can insert own sanggahan" ON sanggahan_items
    FOR INSERT WITH CHECK (pengaju_nik = current_setting('app.current_user_nik', true));

CREATE POLICY "Warga can update own sanggahan" ON sanggahan_items
    FOR UPDATE USING (pengaju_nik = current_setting('app.current_user_nik', true));

CREATE POLICY "Warga can delete own sanggahan" ON sanggahan_items
    FOR DELETE USING (pengaju_nik = current_setting('app.current_user_nik', true));

CREATE POLICY "Admin can update all sanggahan" ON sanggahan_items
    FOR UPDATE USING (current_setting('app.current_user_role', true) = 'admin');

CREATE POLICY "Admin can delete all sanggahan" ON sanggahan_items
    FOR DELETE USING (current_setting('app.current_user_role', true) = 'admin');

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_warga_users_updated_at BEFORE UPDATE ON warga_users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_users_updated_at BEFORE UPDATE ON admin_users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bansos_applications_updated_at BEFORE UPDATE ON bansos_applications
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sanggahan_items_updated_at BEFORE UPDATE ON sanggahan_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
