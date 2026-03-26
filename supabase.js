const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = "https://rjiauliiykoytumdgscy.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqaWF1bGlpeWtveXR1bWRnc2N5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1NDM3NTgsImV4cCI6MjA5MDExOTc1OH0.Tj4tDm45Tp_Ra0UaZ0VDzUOm3nEnpfsqMD9oxm_aXNQ";

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;