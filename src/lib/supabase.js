import { createClient } from '@supabase/supabase-js';

// Supabase project details
const supabaseUrl = 'https://ymnmkqkfnolnkdxoxuxp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inltbm1rcWtmbm9sbmtkeG94dXhwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDczMTY1NDQsImV4cCI6MjA2Mjg5MjU0NH0.VJRZGT-zUyEQlJfMHC6c6vlqGIo7MLVUHk5GY0AW0y4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
