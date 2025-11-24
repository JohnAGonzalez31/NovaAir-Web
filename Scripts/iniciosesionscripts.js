const usuariosDB = [
  { 
    userId: "JG001", 
    password: "123456", 
    nombre: "John Gonzalez",
    correo: "john.gonzalez@gmail.com",
    telefono: "+1 809 555 2025",
    rol: "cliente"
  },

  { 
    userId: "EnocS002", 
    password: "789012", 
    nombre: "Enoc Suarez",
    correo: "enocS123@gmal.com",
    telefono: "+1 829 555 3030",
    rol: "cliente"
  },
  { 
    userId: "AF3033", 
    password: "admin123", 
    nombre: "Andreiny Feliciano",
    correo: "andreiny.feliciano@novahorizon.com",
    telefono: "+1 829 111 8899",
    rol: "agente"
  },
  { 
    userId: "Silfa456", 
    password: "admin456", 
    nombre: "Juan Carlos",
    correo: "juansilfa@novahorizon.com",
    telefono: "+1 809 222 3344",
    rol: "agente"
  }
  
];

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  const userInput = document.getElementById("userid");
  const passwordInput = document.getElementById("password");
  const msgBox = document.getElementById("login-msg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const uid = userInput.value.trim();
    const pass = passwordInput.value.trim();
    let errores = [];

    if (!uid) errores.push("El User ID es obligatorio.");
    if (!pass) errores.push("La contraseña es obligatoria.");
    if (pass && pass.length < 6) errores.push("La contraseña debe tener al menos 6 caracteres.");

    if (errores.length) {
      mostrarMensaje(errores.join("<br>"), "error");
      return;
    }

    const user = usuariosDB.find(u => u.userId === uid && u.password === pass);

    if (!user) {
      mostrarMensaje("User ID o contraseña incorrectos.", "error");
      return;
    }

    // Guardamos siempre el usuario genérico
    localStorage.setItem("usuarioActual", JSON.stringify(user));

    if (user.rol === "cliente") {
      localStorage.setItem("clienteActual", JSON.stringify(user));

      mostrarMensaje(`Bienvenido, ${user.nombre}. Redirigiendo a tu panel de cliente...`, "info");

      setTimeout(() => {
        window.location.href = "PanelCliente.html";
      }, 1200);

    } else if (user.rol === "agente") {
      localStorage.setItem("agenteActual", JSON.stringify(user));

      mostrarMensaje(`Bienvenido, agente ${user.nombre}. Redirigiendo a tu panel...`, "info");

      setTimeout(() => {
        window.location.href = "PanelAgente.html";
      }, 1200);
    }
  });

  function mostrarMensaje(texto, tipo) {
    msgBox.classList.remove("hidden", "error", "info");
    msgBox.innerHTML = texto;
    msgBox.classList.add(tipo);
  }
});
