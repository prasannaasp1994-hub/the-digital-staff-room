/* ==========================================
   THE DIGITAL STAFF ROOM
   SUPABASE CONFIGURATION
   Founder: A SIVA PRASANNA KUMAR
========================================== */

// 1. Supabase Project URL
const SUPABASE_URL =
  "https://thgzbrfxofbrhgwpnjys.supabase.co";

// 2. Supabase Publishable Key
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_3itsVc82ANElC8D9MmuJFQ_e_RVYZcX";

// 3. Check Supabase library
if (!window.supabase) {
  console.error("Supabase library is not loaded.");
  throw new Error("Supabase library missing");
}

// 4. Create Supabase connection
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

// 5. Make connection available to website
window.supabaseClient = supabaseClient;

// 6. Connection status
console.log(
  "THE DIGITAL STAFF ROOM: Supabase configuration loaded."
);
