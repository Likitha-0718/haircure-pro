// supabaseClient.js

import { createClient } from '@supabase/supabase-js';

// Replace these with your actual Supabase project URL and anon key
const SUPABASE_URL = 'https://thdtyhnboimwzjycpvco.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRoZHR5aG5ib2ltd3pqeWNwdmNvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDg1MjY2MjIsImV4cCI6MjA2NDEwMjYyMn0.dPhJeo0W1EtbhfF5sQjB6lvo1lVX6SgnuW_854zwvGo';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
