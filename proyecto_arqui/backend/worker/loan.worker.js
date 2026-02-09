const redis = require('../app/src/cache/redis');
const pool = require('../app/src/config/postgres');

console.log('🟢 Loan Worker iniciado');

async function processQueue() {
  while (true) {
    try {
      const job = await redis.brpop('loan_queue', 0);

      if (job) {
        const data = JSON.parse(job[1]);
        console.log('🟡 Procesando loan desde Redis:', data);

        await pool.query(
          'INSERT INTO loans (amount, user_id) VALUES ($1, $2)',
          [data.amount, data.user_id]
        );

        console.log('✅ Loan insertado en DB');
      }
    } catch (err) {
      console.error('❌ Error en worker:', err);
    }
  }
}

processQueue();