// ================== UTILIDADES RESERVAS ==================
function obtenerReservasNova() {
  const data = localStorage.getItem("reservasNova");
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Error parseando reservasNova:", e);
    return [];
  }
}

function guardarReservasNova(reservas) {
  localStorage.setItem("reservasNova", JSON.stringify(reservas));
}

// ================== RENDERIZAR LISTA ==================
function renderizarReservas(cliente) {
  const contenedor = document.getElementById("contenedorReservas");
  const mensaje = document.getElementById("mensajeReservas");
  const contador = document.getElementById("contadorReservas");

  const todas = obtenerReservasNova();

  // filtrar por cliente
  const misReservas = todas.filter(r =>
    r.cliente &&
    ((r.cliente.userId && r.cliente.userId === cliente.userId) ||
     (r.cliente.correo && r.cliente.correo === cliente.correo))
  );

  // ordenar por fecha de salida descendente
  misReservas.sort((a, b) => {
    const fa = a.fechaIda || "";
    const fb = b.fechaIda || "";
    // formato esperado DD/MM/YYYY
    const pa = fa.split("/").reverse().join("-");
    const pb = fb.split("/").reverse().join("-");
    return (pb > pa) ? 1 : (pb < pa ? -1 : 0);
  });

  if (misReservas.length === 0) {
    if (contador) contador.textContent = "0 reservas encontradas";
    if (contenedor) contenedor.innerHTML = "";
    if (mensaje) {
      mensaje.style.display = "block";
      mensaje.textContent = "Aún no has realizado ninguna reserva.";
    }
    return;
  }

  if (mensaje) {
    mensaje.style.display = "none";
  }
  if (contador) {
    contador.textContent = misReservas.length + " reserva(s) encontradas";
  }

  if (!contenedor) return;

  contenedor.innerHTML = misReservas.map(r => {
    const estadoReserva = r.estadoReserva || "Activa";
    const estadoPago = r.estadoPago || "Pendiente";
    const claseEstado = (estadoReserva === "Cancelada") ? "reserva-cancelada" : "";
    const disabledCancelar = (estadoReserva === "Cancelada") ? "disabled" : "";

    return `
      <article class="reserva-row ${claseEstado}">
        <div class="reserva-row-main">
          <div class="reserva-row-col">
            <p class="reserva-codigo">RES-${r.idReserva}</p>
            <p class="reserva-vuelo">${r.origen} → ${r.destino}</p>
            <p class="reserva-fecha">Salida: ${r.fechaIda || "-"} • ${r.horaSalida || ""}</p>
          </div>
          <div class="reserva-row-col">
            <p class="reserva-pasajero">Pasajero: <strong>${r.pasajero}</strong></p>
            <p class="reserva-detalle">Pasajeros: ${r.pasajeros || 1} • Asiento: ${r.asiento || "-"}</p>
            <p class="reserva-total">Total: <strong>US$ ${r.total || r.precio || 0}</strong></p>
          </div>
          <div class="reserva-row-col">
            <p class="reserva-estado reserva-estado-pago">Pago: ${estadoPago}</p>
            <p class="reserva-estado reserva-estado-reserva">Estado: ${estadoReserva}</p>
          </div>
        </div>
        <div class="reserva-row-actions">
          <button class="btn-secundario" data-id="${r.idReserva}">Ver detalle</button>
          <button class="btn-cancelar-reserva" data-id="${r.idReserva}" ${disabledCancelar}>
            Cancelar
          </button>
        </div>
      </article>
    `;
  }).join("");

  // listeners para cancelar
  document.querySelectorAll(".btn-cancelar-reserva").forEach(btn => {
    btn.addEventListener("click", function() {
      const id = parseInt(this.dataset.id, 10);
      cancelarReservaCliente(id, cliente);
    });
  });

  // "Ver detalle" -> alerta sencilla
  document.querySelectorAll(".btn-secundario").forEach(btn => {
    btn.addEventListener("click", function() {
      const id = parseInt(this.dataset.id, 10);
      const todas = obtenerReservasNova();
      const r = todas.find(x => x.idReserva === id);
      if (!r) return;
      alert(
        "Detalle de reserva\n\n" +
        "Reserva: RES-" + r.idReserva + "\n" +
        "Vuelo: " + (r.vueloId || "") + " (" + r.origen + " → " + r.destino + ")\n" +
        "Fecha salida: " + (r.fechaIda || "-") + " " + (r.horaSalida || "") + "\n" +
        "Pasajero: " + r.pasajero + "\n" +
        "Asiento: " + (r.asiento || "-") + "\n" +
        "Total: US$ " + (r.total || r.precio || 0) + "\n" +
        "Estado reserva: " + (r.estadoReserva || "Activa") + "\n" +
        "Estado pago: " + (r.estadoPago || "Pendiente")
      );
    });
  });
}

// ================== CANCELAR RESERVA ==================
function cancelarReservaCliente(idReserva, cliente) {
  const todas = obtenerReservasNova();
  const idx = todas.findIndex(r => r.idReserva === idReserva);
  if (idx === -1) return;

  const reserva = todas[idx];
  if (reserva.estadoReserva === "Cancelada") {
    alert("Esta reserva ya está cancelada.");
    return;
  }

  const confirma = window.confirm(
    "¿Seguro que deseas cancelar la reserva RES-" + idReserva + "?\n" +
    "Esta acción liberará tu asiento en el vuelo."
  );

  if (!confirma) return;

  // marcar como cancelada
  todas[idx].estadoReserva = "Cancelada";
  guardarReservasNova(todas);

  // si era la reservaActual, limpiarla para que el Panel no muestre "Próximo vuelo"
  const reservaActualData = localStorage.getItem("reservaActual");
  if (reservaActualData) {
    try {
      const ra = JSON.parse(reservaActualData);
      if (ra.idReserva === idReserva) {
        localStorage.removeItem("reservaActual");
      }
    } catch (e) {
      console.error("Error parseando reservaActual:", e);
    }
  }

  // simular correo de confirmación
  alert(
    "Tu reserva ha sido cancelada correctamente.\n" +
    "Se ha enviado un correo de confirmación a " + (cliente.correo || "tu correo registrado") + "."
  );

  // volver a dibujar la lista
  renderizarReservas(cliente);
}

// ================== INICIALIZACIÓN ==================
document.addEventListener("DOMContentLoaded", function () {
  // verificar login
  const data = localStorage.getItem("clienteActual");
  if (!data) {
    window.location.href = "InicioSesion.html";
    return;
  }
  const cliente = JSON.parse(data);

  // rellenar sidebar con datos del cliente
  const nombreEl = document.getElementById("sidebarNombreCliente");
  const emailEl  = document.getElementById("sidebarEmailCliente");
  if (nombreEl) nombreEl.textContent = cliente.nombre;
  if (emailEl)  emailEl.textContent  = cliente.correo;

  // (opcional) título arriba
  const tituloNombre = document.getElementById("nombreCliente");
  if (tituloNombre) tituloNombre.textContent = cliente.nombre;

  // renderizar reservas
  renderizarReservas(cliente);

  // botón cerrar sesión
  const btnCerrar = document.getElementById("btnCerrarSesionLateral");
  if (btnCerrar) {
    btnCerrar.addEventListener("click", function () {
      localStorage.removeItem("clienteActual");
      window.location.href = "InicioSesion.html";
    });
  }
});
