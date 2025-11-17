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
    console.log('Fetching courses from MySQL');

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

    const courses = await client.query(`SELECT * FROM courses`);
    
    await client.close();

    console.log(`Fetched ${courses.length} courses`);

    return new Response(
      JSON.stringify({ courses }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error fetching courses from MySQL:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
