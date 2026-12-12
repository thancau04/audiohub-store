/**
 * Khởi tạo cơ sở dữ liệu: tạo bảng (schema.sql) và nạp dữ liệu mẫu (seed.sql).
 *
 * Cách dùng:
 *   npm run db:init     -> tạo bảng nếu chưa có, nạp dữ liệu mẫu (không trùng)
 *   npm run db:reset    -> XÓA toàn bộ bảng rồi tạo lại (mất hết dữ liệu!)
 *
 * Script dùng DATABASE_URL trong file .env, nên có thể chạy từ máy cá nhân
 * và trỏ tới PostgreSQL trên Render bằng "External Database URL".
 */
const fs = require('fs');
const path = require('path');

async function initDatabase(pool, { reset = false } = {}) {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');

  if (reset) {
    await pool.query(
      'DROP TABLE IF EXISTS order_items, orders, stock_movements, user_sessions, users, products, brands, categories CASCADE;'
    );
    console.log('[DB] Dropped existing tables.');
  }

  await pool.query(schema);
  console.log('[DB] Tables verified/created.');

  await pool.query(seed);
  const { rows } = await pool.query('SELECT COUNT(*)::int AS n FROM products');
  console.log(`[DB] Seed data loaded. Current product count: ${rows[0].n}.`);
}

module.exports = { initDatabase };

// Run directly: node db/init.js [--reset]
if (require.main === module) {
  const { pool, useSSL } = require('../src/db');
  const reset = process.argv.includes('--reset');
  console.log(`[DB] Connecting... (SSL: ${useSSL ? 'enabled' : 'disabled'})`);
  initDatabase(pool, { reset })
    .then(() => pool.end())
    .catch(async (err) => {
      console.error('[DB] Initialization failed:', err.message);
      await pool.end().catch(() => {});
      process.exit(1);
    });
}
