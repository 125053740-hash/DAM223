 
export async function guardarUsuarios(usuarios) {
  window.localStorage.setItem('usuarios', JSON.stringify(usuarios));
}


export async function recuperarUsuarios() {
  if (typeof window === 'undefined') {
    return [];
  }

  const datos = window.localStorage.getItem('usuarios');
  return datos ? JSON.parse(datos) : [];
}


export async function eliminarAlmacenamiento() {
  window.localStorage.removeItem('usuarios');
}
