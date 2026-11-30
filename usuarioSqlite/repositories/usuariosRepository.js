import { abrirBaseDeDatos } from '../database/database';


export async function insertarUsuario(nombre, edad) {
  const db = await abrirBaseDeDatos();

  const resultado = await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?);',
    [nombre, edad]
  );

  return resultado.lastInsertRowId;
}


export async function obtenerUsuarios() {
  const db = await abrirBaseDeDatos();

  const lista = await db.getAllAsync('SELECT * FROM usuarios;');

  return lista;
}


export async function actualizarUsuarioBD(id, nombre, edad) {
  const db = await abrirBaseDeDatos();

  await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?;',
    [nombre, edad, id]
  );
}


export async function eliminarUsuarioBD(id) {
  const db = await abrirBaseDeDatos();

  await db.runAsync(
    'DELETE FROM usuarios WHERE id = ?;',
    [id]
  );
}