import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Client } from "https://deno.land/x/mysql@v2.12.1/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { userId, email, fullName, major, degree } = await req.json();

    console.log('Syncing user to MySQL:', { userId, email, fullName, major, degree });

    // Extract hostname from connection string or use DB_HOST if provided
    const connectionString = Deno.env.get('DB_INSTANCE_CONNECTION') || '';
    const dbHost = Deno.env.get('DB_HOST') || connectionString.split(':')[0];

    const client = await new Client().connect({
      hostname: dbHost,
      username: Deno.env.get('DB_USER') || '',
      password: Deno.env.get('DB_PASSWORD') || '',
      db: Deno.env.get('DB_NAME') || '',
      port: 3306,
    });

    // Check if user exists
    const existingUser = await client.query(
      `SELECT * FROM users WHERE user_id = ?`,
      [userId]
    );

    if (existingUser.length > 0) {
      // Update existing user
      await client.execute(
        `UPDATE users SET email = ?, name = ?, major = ?, degree = ? WHERE user_id = ?`,
        [email, fullName, major, degree, userId]
      );
      console.log('User updated in MySQL');
    } else {
      // Insert new user
      await client.execute(
        `INSERT INTO users (user_id, email, name, major, degree) VALUES (?, ?, ?, ?, ?)`,
        [userId, email, fullName, major, degree]
      );
      console.log('User created in MySQL');
    }

    await client.close();

    return new Response(
      JSON.stringify({ success: true, message: 'User synced successfully' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error syncing user to MySQL:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
