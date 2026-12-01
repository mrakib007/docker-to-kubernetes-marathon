const fastify = require('fastify')({ logger: true });
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

fastify.get('/', async () => {
  const result = await pool.query('SELECT NOW()');

  return {
    message: 'Docker Compose is working!',
    databaseTime: result.rows[0].now
  };
});

fastify.get('/health', async () => {
  return { status: 'healthy' };
});

process.on('SIGTERM', async () => {
  try {
    await fastify.close();
    await pool.end();
    process.exit(0);
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
});

fastify.listen({
  port: 3000,
  host: '0.0.0.0'
}).catch((error) => {
  fastify.log.error(error);
  process.exit(1);
});