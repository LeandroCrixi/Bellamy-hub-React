import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://jkugrjfgpohuupvnvakm.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImprdWdyamZncG9odXVwdm52YWttIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA1OTM4MTEsImV4cCI6MjA1NjE2OTgxMX0.IpbK-ZBAVn3mjxtKubsekxYKppHG3rGg27Nk1u4aEk8';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
