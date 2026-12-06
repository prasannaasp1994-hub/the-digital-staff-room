
/*
  THE DIGITAL STAFF ROOM
  Founder: A SIVA PRASANNA KUMAR
  Supabase Configuration
*/

// 1. Supabase Project URL
const SUPABASE_URL =
  "https://thgzbrfxofbrhgwpnjys.supabase.co";

// 2. Supabase Publishable Key
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_3itsVc82ANElC8D9MmuJFQ_e_RVYZcX";

// 3. Check Supabase library
if (!window.supabase) {
  throw new Error(
    "Supabase library not loaded. Check index.html."
  );
}

// 4. Create Supabase connection
window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

// 5. Connection status
console.log(
  "THE DIGITAL STAFF ROOM: Supabase initialized."
);
