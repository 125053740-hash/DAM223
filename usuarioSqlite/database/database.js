import * as SQLite from 'expo-sqlite';


export async function abrirBaseDeDatos() {
  const db = await SQLite.openDatabaseAsync('usuarios.db');
  return db;
}


export async function crearTablaUsuarios() {
  const db = await abrirBaseDeDatos();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INTEGER NOT NULL
    );
  `);
}