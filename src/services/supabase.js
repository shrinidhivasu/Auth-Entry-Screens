import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://grvoqxhmrblevqworezp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdydm9xeGhtcmJsZXZxd29yZXpwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgxMzkzNzQsImV4cCI6MjA4MzcxNTM3NH0.qv3O95a87_p24xQP_3_gYVAMxwnRRF_1T4QF3Uc6H_0';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
