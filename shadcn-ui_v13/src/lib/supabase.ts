import { createClient } from '@supabase/supabase-js';

// These environment variables need to be set in your .env file
// or in your deployment platform (Vercel, Netlify, etc.)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Missing Supabase environment variables. Please check your .env file.');
}

// Prevent crash if variables are missing by using a placeholder
// This allows the app to load (though data fetching will fail gracefully)
const url = supabaseUrl || 'https://placeholder-project.supabase.co';
const key = supabaseAnonKey || 'placeholder-key';

export const supabase = createClient(url, key);