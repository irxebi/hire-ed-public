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

  let client: Client | null = null;

  try {
    const { action, userId, courseId } = await req.json();
    
    console.log(`Saved courses action: ${action} for user: ${userId}`);

    const dbHost = Deno.env.get('DB_HOST') || '';
    const dbUser = Deno.env.get('DB_USER') || '';
    const dbName = Deno.env.get('DB_NAME') || '';
    const dbPassword = Deno.env.get('DB_PASSWORD') || '';

    client = await new Client().connect({
      hostname: dbHost,
      username: dbUser,
      password: dbPassword,
      db: dbName,
      port: 3306,
    });

    // Ensure saved_courses table exists
    await client.execute(`
      CREATE TABLE IF NOT EXISTS saved_courses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id VARCHAR(255) NOT NULL,
        course_id INT NOT NULL,
        saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_user_course (user_id, course_id)
      )
    `);

    if (action === 'get') {
      // Get saved courses for user with course details
      const savedCourses = await client.query(`
        SELECT sc.id, sc.course_id, sc.saved_at, c.subject, c.course_title, c.rating, c.level
        FROM saved_courses sc
        LEFT JOIN courses c ON sc.course_id = c.course_id
        WHERE sc.user_id = ?
        ORDER BY sc.saved_at DESC
      `, [userId]);

      await client.close();
      
      return new Response(
        JSON.stringify({ savedCourses }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'save') {
      await client.execute(`
        INSERT IGNORE INTO saved_courses (user_id, course_id) VALUES (?, ?)
      `, [userId, courseId]);

      await client.close();
      
      return new Response(
        JSON.stringify({ success: true, message: 'Course saved' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'remove') {
      await client.execute(`
        DELETE FROM saved_courses WHERE user_id = ? AND course_id = ?
      `, [userId, courseId]);

      await client.close();
      
      return new Response(
        JSON.stringify({ success: true, message: 'Course removed' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    await client.close();
    
    return new Response(
      JSON.stringify({ error: 'Invalid action' }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error with saved courses:', error);
    if (client) await client.close();
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
