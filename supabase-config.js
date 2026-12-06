
/* THE DIGITAL STAFF ROOM
   Founder: A SIVA PRASANNA KUMAR
*/

const SUPABASE_URL =
  "https://thgzbrfxofbrhgwpnjys.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "PASTE_YOUR_CURRENT_PUBLISHABLE_KEY_HERE";

if (!window.supabase) {
  throw new Error("Supabase library failed to load.");
}

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log("THE DIGITAL STAFF ROOM: Supabase connected.");
