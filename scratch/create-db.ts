import mysql from 'mysql2/promise';

async function run() {
  try {
    const connection = await mysql.createConnection('mysql://root:@localhost:3306');
    await connection.query('CREATE DATABASE IF NOT EXISTS `belajar-vibecod`;');
    console.log('Database created or already exists.');
    await connection.end();
  } catch (error) {
    console.error('Error creating database:', error);
  }
}
run();
