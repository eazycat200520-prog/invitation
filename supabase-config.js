/* Supabase project (free tier) for the guest photo album.
   url + anonKey are public by design: the anon key only allows what the
   storage policies allow (insert into guest-photos, read only when signed in).
   Bucket is private; the couple's admin page reads it with signed links. */
window.SB_CONFIG = {
  url: "https://zjkgeswjysbgzcomrlce.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpqa2dlc3dqeXNiZ3pjb21ybGNlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxNjQ0MjUsImV4cCI6MjExMjc0MDQyNX0.7jdJ0a_lu_HPxb9L1OlOKgyNUVkWNihA-_rFNngiZjk",
  bucket: "guest-photos"
};
