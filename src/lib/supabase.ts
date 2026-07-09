import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://oftdbnebxalbrrvyprtt.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9mdGRibmVieGFsYnJydnlwcnR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM1NjkxMTcsImV4cCI6MjA5OTE0NTExN30.HPofZXVQFdv8vv7BiiKhHhSM_BufE-zi2pcO5zBwQDo";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);