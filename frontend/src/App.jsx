
import { useState } from 'react';
import { supabase } from './api';

export default function App() {
  const [status, setStatus] = useState('Not tested');

  async function testConnection() {
    setStatus('Connecting...');

    try {
      const { error } = await supabase.auth.getUser();

      if (error && error.name !== 'AuthSessionMissingError') {
        throw error;
      }

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/settings`,
        {
          headers: {
            apikey: import.meta.env.VITE_SUPABASE_ANON_KEY
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus('Supabase connection successful!');
    } catch (error) {
      setStatus('Connection failed: ' + error.message);
    }
  }

  return (
    <main style={{ padding: '40px', textAlign: 'center' }}>
      <h1>KuralHire AI</h1>
      <h2>Supabase Connection Test</h2>

      <button onClick={testConnection}>
        Test Connection
      </button>

      <p role="status">{status}</p>
    </main>
  );
}
