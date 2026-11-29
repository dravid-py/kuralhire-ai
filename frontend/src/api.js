
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export async function api(path, method = 'GET', body) {
  const { data } = await supabase.auth.getSession();

  const response = await fetch(
    (import.meta.env.VITE_API_URL || '/api') + path,
    {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${data.session?.access_token || ''}`
      },
      ...(body ? { body: JSON.stringify(body) } : {})
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || 'Request failed');
  }

  return result;
}
