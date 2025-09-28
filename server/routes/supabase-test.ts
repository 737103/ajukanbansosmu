import { RequestHandler } from "express";
import { supabase } from "../lib/supabase";

export const handleSupabaseTest: RequestHandler = async (req, res) => {
  try {
    // Test Supabase connection by fetching admin users
    const { data, error } = await supabase
      .from('admin_users')
      .select('*')
      .limit(1);

    if (error) {
      console.error('Supabase test error:', error);
      return res.status(500).json({ 
        success: false, 
        error: 'Database connection failed',
        details: error.message 
      });
    }

    res.json({ 
      success: true, 
      message: 'Supabase connection successful',
      data: data || []
    });
  } catch (error) {
    console.error('Supabase test error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};
