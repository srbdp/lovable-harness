// Database types — replace with generated types from Supabase CLI:
//   npx supabase gen types typescript --local > src/integrations/supabase/types.ts
//
// Or from remote:
//   npx supabase gen types typescript --project-id YOUR_PROJECT_ID > src/integrations/supabase/types.ts

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
