// Test Supabase connection and RLS status
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://whagnxoveqgadudxxxsw.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndoYWdueG92ZXFnYWR1ZHh4eHN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwMTY1MjcsImV4cCI6MjA3NDU5MjUyN30.cXq2pkuY8V10ymWrW9KjEL4M_S-J8EnwvXgkGQJfOGA';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  console.log('Testing Supabase connection...');
  
  try {
    // Test 1: Check if we can read from warga_users
    console.log('\n1. Testing warga_users table...');
    const { data: wargaData, error: wargaError } = await supabase
      .from('warga_users')
      .select('nik')
      .limit(1);
    
    if (wargaError) {
      console.error('❌ Error reading warga_users:', wargaError);
    } else {
      console.log('✅ warga_users readable:', wargaData);
    }
    
    // Test 2: Check if we can read from bansos_applications
    console.log('\n2. Testing bansos_applications table...');
    const { data: bansosData, error: bansosError } = await supabase
      .from('bansos_applications')
      .select('id')
      .limit(1);
    
    if (bansosError) {
      console.error('❌ Error reading bansos_applications:', bansosError);
    } else {
      console.log('✅ bansos_applications readable:', bansosData);
    }
    
    // Test 3: Try to insert a test record
    console.log('\n3. Testing insert into bansos_applications...');
    const { data: insertData, error: insertError } = await supabase
      .from('bansos_applications')
      .insert({
        nik: '7371032582563691',
        nama: 'Test User',
        kategori: 'Test',
        deskripsi: 'Test description',
        ktp_data_url: 'test',
        kk_data_url: 'test',
        rumah_depan_data_url: 'test',
        rumah_dalam_data_url: 'test',
        selfie_data_url: 'test',
        location: { lat: 0, lng: 0 },
        status: 'diajukan'
      })
      .select()
      .single();
    
    if (insertError) {
      console.error('❌ Error inserting into bansos_applications:', insertError);
    } else {
      console.log('✅ Insert successful:', insertData);
      
      // Clean up test record
      await supabase
        .from('bansos_applications')
        .delete()
        .eq('id', insertData.id);
      console.log('✅ Test record cleaned up');
    }
    
  } catch (error) {
    console.error('❌ Connection test failed:', error);
  }
}

testConnection();
