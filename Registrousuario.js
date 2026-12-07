document.addEventListener("DOMContentLoaded", () => {
  const formRegistro = document.getElementById("form-registro");
  const saludoUsuario = document.getElementById("saludo-usuario");
  const inputNombre = document.getElementById("nombre-usuario");
  const inputCorreo = document.getElementById("correo-usuario");
  const mostrarNombre = document.getElementById("mostrar-nombre");
  const mostrarCorreo = document.getElementById("mostrar-correo");
  const btnCerrarSesion = document.getElementById("btn-cerrar-sesion");

  if (!formRegistro || !saludoUsuario) return;

  function verificarUsuario() {
    const raw = localStorage.getItem("visitanteDostoyevski");
    const usuarioGuardado = raw ? JSON.parse(raw) : null;

    if (usuarioGuardado && usuarioGuardado.nombre && usuarioGuardado.correo) {
      mostrarNombre.textContent = usuarioGuardado.nombre;
      mostrarCorreo.textContent = usuarioGuardado.correo;
      formRegistro.classList.add("oculto");
      saludoUsuario.classList.remove("oculto");
    } else {
      formRegistro.classList.remove("oculto");
      saludoUsuario.classList.add("oculto");
    }
  }

  formRegistro.addEventListener("submit", () => {
    const datosUsuario = {
      nombre: inputNombre.value.trim(),
      correo: inputCorreo.value.trim(),
      fechaRegistro: new Date().toLocaleString()
    };

    if (datosUsuario.nombre && datosUsuario.correo) {
      localStorage.setItem("visitanteDostoyevski", JSON.stringify(datosUsuario));
    }
  });

  if (btnCerrarSesion) {
    btnCerrarSesion.addEventListener("click", () => {
      localStorage.removeItem("visitanteDostoyevski");
      verificarUsuario();
    });
  }

  verificarUsuario();
});