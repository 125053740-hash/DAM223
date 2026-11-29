import {
  guardarUsuarios,
  recuperarUsuarios,
  eliminarAlmacenamiento,
} from '../storage/localStorage';


export function validarUsuario(nombre, edad) {
  if (!nombre || nombre.trim() === '') {
    return 'El nombre es obligatorio.';
  }

  if (!edad || edad.toString().trim() === '') {
    return 'La edad es obligatoria.';
  }

  const edadNumero = Number(edad);
  if (!Number.isInteger(edadNumero) || edadNumero < 1 || edadNumero > 120) {
    return 'La edad debe ser un número entero entre 1 y 120.';
  }

  return null;
}

export async function obtenerUsuarios() {
  return await recuperarUsuarios();
}

export async function crearUsuario(nombre, edad) {
  const usuarios = await recuperarUsuarios();
  const nuevoUsuario = {
    id: Date.now().toString(),
    nombre: nombre.trim(),
    edad: Number(edad),
  };

  await guardarUsuarios([...usuarios, nuevoUsuario]);
  return nuevoUsuario;
}


export async function actualizarUsuario(id, nombre, edad) {
  const usuarios = await recuperarUsuarios();
  const usuariosActualizados = usuarios.map((usuario) =>
    usuario.id === id
      ? { ...usuario, nombre: nombre.trim(), edad: Number(edad) }
      : usuario
  );

  await guardarUsuarios(usuariosActualizados);
  return usuariosActualizados.find((usuario) => usuario.id === id);
}


export async function eliminarUsuario(id) {
  const usuarios = await recuperarUsuarios();
  const usuariosRestantes = usuarios.filter((usuario) => usuario.id !== id);
  await guardarUsuarios(usuariosRestantes);

  if (usuariosRestantes.length === 0) {
    await eliminarAlmacenamiento();
  }
}
