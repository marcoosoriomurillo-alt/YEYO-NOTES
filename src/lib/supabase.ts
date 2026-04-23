import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ohwvwxipslmweqvnpxfp.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9od3Z3eGlwc2xtd2Vxdm5weGZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY2NDUyMzgsImV4cCI6MjA5MjIyMTIzOH0.ESfwbYaMAHzAxCk9UkDp93QdGbsc6FZ7BP8sL2sSqng'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)