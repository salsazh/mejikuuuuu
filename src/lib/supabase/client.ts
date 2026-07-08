import { createBrowserClient } from "@supabase/ssr";

function createMockQuery() {
  const query: any = {
    select: () => query,
    insert: async () => ({ data: null, error: null }),
    upsert: async () => ({ data: null, error: null }),
    update: () => query,
    delete: () => query,
    eq: () => query,
    neq: () => query,
    order: () => query,
    limit: () => query,
    single: async () => ({ data: null, error: null }),
    maybeSingle: async () => ({ data: null, error: null }),
  };

  return query;
}

function createMockSupabaseClient() {
  return {
    auth: {
      getUser: async () => ({
        data: {
          user: {
            id: "demo-user",
            email: "admin@mejiku.com",
          },
        },
        error: null,
      }),
      getSession: async () => ({
        data: {
          session: null,
        },
        error: null,
      }),
      signOut: async () => ({ error: null }),
    },

    from: () => createMockQuery(),

    storage: {
      from: () => ({
        upload: async () => ({ data: null, error: null }),
        getPublicUrl: () => ({
          data: {
            publicUrl: "",
          },
        }),
        remove: async () => ({ data: null, error: null }),
      }),
    },
  };
}

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return createMockSupabaseClient() as any;
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}