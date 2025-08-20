require('dotenv').config();

const common = {
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  dialect: process.env.DB_DIALECT || "postgres",
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false, // Neon pakai self-signed cert
    },
  },
};

module.exports = {
  development: common,
  test: {
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'pass',
    database: process.env.DB_NAME_TEST || 'database_test',
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'postgres'
  },
  production: common,  // 👈 sekarang pakai config yang sama dengan development
};
