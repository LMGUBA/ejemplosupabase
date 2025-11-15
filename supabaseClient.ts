// @ts-nocheck
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rklcbxhxxdwoguqqrrkr.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJrbGNieGh4eGR3b2d1cXFycmtyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxNjU4MjIsImV4cCI6MjA3ODc0MTgyMn0.bU6tck2xN-Pcqowzxn3t2YErwPYxNVZKjKAymwur_Gk';

// The Supabase client is exposed on the window object because we're loading it from a CDN.
export const supabase = createClient(supabaseUrl, supabaseKey);