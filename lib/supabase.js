// lib/supabase.js
import { createClient as createPublicClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

// For server functions needing auth context (inside route handlers only)
export const createClient = (cookieStore) =>
  createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: () => {},
      },
    }
  );

// For backend logic (e.g. actions, jobs)
export const supabaseAdmin = createPublicClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);
