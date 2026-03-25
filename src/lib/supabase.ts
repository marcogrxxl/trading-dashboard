import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://awvrxoajkaceksxdarpz.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3dnJ4b2Fqa2FjZWtzeGRhcnB6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ0NTU5NzYsImV4cCI6MjA5MDAzMTk3Nn0.eWuKtQAMmKgg-ccuodco_zKT3ov34BHYNQD8iAOwKl4";

export const supabase = createClient(supabaseUrl, supabaseKey);