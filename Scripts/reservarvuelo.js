// ====================== UTILIDAD: LEER VUELO SELECCIONADO ======================
function obtenerVueloSeleccionado() {
  const data = localStorage.getItem("vueloSeleccionado");
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Error parseando vueloSeleccionado:", e);
    return null;
  }
}

// ====================== UTILIDAD: RESERVAS (BD SIMULADA) ======================
function obtenerReservas() {
  const data = localStorage.getItem("reservasNova");
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Error parseando reservasNova:", e);
    return [];
  }
}

function guardarReservas(reservas) {
  localStorage.setItem("reservasNova", JSON.stringify(reservas));
}

// ====================== GENERAR CÓDIGOS DE ASIENTOS POR CLASE ======================
function generarAsientosPorClase(clase) {
  const filas = 6;
  const cols = 6;

  let prefijo;
  let base = 100;

  if ((clase || "").toLowerCase().includes("econom")) {
    prefijo = "E-";
    base = 100;
  } else if ((clase || "").toLowerCase().includes("negoc")) {
    prefijo = "N-";
    base = 200;
  } else {
    prefijo = "P-";
    base = 300;
  }

  const matriz = [];
  let contador = base + 1;

  for (let f = 0; f < filas; f++) {
    const fila = [];
    for (let c = 0; c < cols; c++) {
      fila.push(prefijo + contador);
      contador++;
    }
    matriz.push(fila);
  }
  return matriz;
}

// ====================== PINTAR RESUMEN DE VUELO ======================
function pintarResumenVuelo(vuelo) {
  const cont = document.getElementById("infoVuelo");
  if (!cont) return;

  cont.innerHTML = `
    <p><span class="label">Vuelo:</span> ${vuelo.idVuelo || vuelo.codigo || "—"}</p>
    <p><span class="label">Ruta:</span> ${vuelo.origen} → ${vuelo.destino}</p>
    <p><span class="label">Fecha de salida:</span> ${vuelo.fechaIda || vuelo.fecha}</p>
    <p><span class="label">Clase:</span> ${vuelo.clase || "Economica"}</p>
    <p><span class="label">Precio base:</span> US$ ${vuelo.precio}</p>
  `;
}

// ====================== PINTAR ASIENTOS ======================
let asientoSeleccionado = null;
let matrizAsientos = [];

function pintarAsientos(vuelo) {
  const cont = document.getElementById("seatGrid");
  if (!cont) return;

  // Generar estructura de asientos según la clase
  matrizAsientos = generarAsientosPorClase(vuelo.clase || "Economica");

  const reservas = obtenerReservas();
  const vueloId = vuelo.idVuelo || vuelo.codigo;

  // ===========================
  // LIBERAR ASIENTOS CANCELADOS
  // ===========================

  
  const asientosOcupados = new Set(
    reservas
      .filter(r => r.vueloId === vueloId && r.estadoReserva !== "Cancelada")
      .map(r => r.asiento)
  );

  cont.innerHTML = "";

  // Pintar filas y botones
  matrizAsientos.forEach((fila) => {
    const filaDiv = document.createElement("div");
    filaDiv.className = "fila-asientos";

    fila.forEach(cod => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = cod.split("-")[1];  // solo número visible
      btn.dataset.codigoAsiento = cod;

      const ocupado = asientosOcupados.has(cod);

      btn.classList.add("asiento-btn");

      if (ocupado) {
        btn.classList.add("asiento-ocupado");
        btn.disabled = true;
      } else {
        btn.classList.add("asiento-disponible");
      }

      // Evento al seleccionar
      btn.addEventListener("click", () => {
        if (btn.classList.contains("asiento-ocupado")) return;

        // Quitar selección previa
        document
          .querySelectorAll(".asiento-seleccionado")
          .forEach(b => b.classList.remove("asiento-seleccionado"));

        // Seleccionar el actual
        asientoSeleccionado = cod;
        btn.classList.add("asiento-seleccionado");

        // Mostrar en texto debajo
        const textoAsiento = document.getElementById("textoAsiento");
        if (textoAsiento) {
          textoAsiento.textContent = `Asiento seleccionado: ${asientoSeleccionado}`;
        }
      });

      filaDiv.appendChild(btn);
    });

    cont.appendChild(filaDiv);
  });
}


// ====================== CALCULAR TOTAL ======================
function calcularTotal(vuelo, numPasajeros, tipoEquipaje) {
  let total = vuelo.precio * numPasajeros;

  switch (tipoEquipaje) {
    case "solo-mano":
      break;
    case "1-maleta":
      total += 35 * numPasajeros;
      break;
    case "2-maletas":
      total += 60 * numPasajeros;
      break;
    default:
      break;
  }
  return total;
}

// ====================== ALERTAS ======================
function mostrarMensajeReserva(tipo, mensaje) {
  const mensajeEl = document.getElementById("mensajeReserva");
  if (!mensajeEl) return;

  mensajeEl.classList.remove("alerta-exito", "alerta-error");
  mensajeEl.style.display = "block";

  if (tipo === "exito") {
    mensajeEl.classList.add("alerta-exito");
  } else {
    mensajeEl.classList.add("alerta-error");
  }
  mensajeEl.textContent = mensaje;
}

function mostrarMensajePago(tipo, mensaje) {
  const mensajeEl = document.getElementById("mensajePago");
  if (!mensajeEl) return;

  mensajeEl.classList.remove("alerta-exito", "alerta-error");
  mensajeEl.style.display = "block";

  if (tipo === "exito") {
    mensajeEl.classList.add("alerta-exito");
  } else {
    mensajeEl.classList.add("alerta-error");
  }
  mensajeEl.textContent = mensaje;
}

// ====================== GLOBALES PARA PAGO ======================
let reservaPendientePago = null;

// ====================== INICIALIZAR PANTALLA ======================
document.addEventListener("DOMContentLoaded", () => {
  const vuelo = obtenerVueloSeleccionado();
  if (!vuelo) {
    window.location.href = "buscarvueloclient.html";
    return;
  }

  pintarResumenVuelo(vuelo);
  pintarAsientos(vuelo);

  const form = document.getElementById("formReserva");
  const textoTotal = document.getElementById("textoTotal");
  const inputPasajeros = document.getElementById("pasajeros");
  const selectEquipaje = document.getElementById("equipaje");
  const seccionPago = document.getElementById("seccionPago");

  const actualizarTotal = () => {
    const pasajeros = parseInt(inputPasajeros.value, 10) || 1;
    const equipaje = selectEquipaje.value;
    const total = calcularTotal(vuelo, pasajeros, equipaje);
    if (textoTotal) {
      textoTotal.textContent = `Total estimado: US$ ${total}`;
    }
  };

  inputPasajeros.addEventListener("input", actualizarTotal);
  selectEquipaje.addEventListener("change", actualizarTotal);
  actualizarTotal();

  // ----- SUBMIT RESERVA (PASO 1) -----
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombrePasajero").value.trim();
    const pasajeros = parseInt(inputPasajeros.value, 10) || 1;
    const equipaje = selectEquipaje.value;

    if (!nombre) {
      mostrarMensajeReserva("error", "Debes ingresar el nombre del pasajero.");
      return;
    }
    if (!asientoSeleccionado) {
      mostrarMensajeReserva("error", "Debes seleccionar un asiento antes de confirmar.");
      return;
    }

    const reservas = obtenerReservas();
    const vueloId = vuelo.idVuelo || vuelo.codigo;

    const yaOcupado = reservas.some(r =>
      r.vueloId === vueloId && r.asiento === asientoSeleccionado
    );

    if (yaOcupado) {
      mostrarMensajeReserva("error", "Lo sentimos, ese asiento acaba de ser reservado. Selecciona otro.");
      pintarAsientos(vuelo);
      asientoSeleccionado = null;
      const textoAsiento = document.getElementById("textoAsiento");
      if (textoAsiento) {
        textoAsiento.textContent = "Aún no has seleccionado un asiento.";
      }
      return;
    }

    const total = calcularTotal(vuelo, pasajeros, equipaje);

    // leer cliente actual (si está logueado)
    let clienteActual = null;
    const dataCliente = localStorage.getItem("clienteActual");
    if (dataCliente) {
      try {
        clienteActual = JSON.parse(dataCliente);
      } catch (e) {
        console.error("Error parseando clienteActual:", e);
      }
    }

    const nuevaReserva = {
      idReserva: Date.now(),

      // datos del vuelo planos
      vueloId: vueloId,
      origen: vuelo.origen,
      destino: vuelo.destino,
      fechaIda: vuelo.fechaIda || vuelo.fecha,
      fechaVuelta: vuelo.fechaVuelta || null,
      clase: vuelo.clase || "Economica",
      precio: vuelo.precio,
      horaSalida: vuelo.horaSalida || "07:30 AM",

      // datos de la reserva
      pasajero: nombre,
      pasajeros: pasajeros,
      equipaje: equipaje,
      metodoPago: "Pendiente",
      estadoPago: "Pendiente",
      asiento: asientoSeleccionado,
      total: total,
      fechaReserva: new Date().toISOString(),

      // vínculo con el cliente
      cliente: clienteActual
        ? {
            userId: clienteActual.userId,
            nombre: clienteActual.nombre,
            correo: clienteActual.correo,
            telefono: clienteActual.telefono
          }
        : null
    };

    reservas.push(nuevaReserva);
    guardarReservas(reservas);

    // Guardar como reserva pendiente para el pago
    reservaPendientePago = nuevaReserva;
    localStorage.setItem("reservaPendientePago", JSON.stringify(nuevaReserva));

    // Bloquear formulario de reserva
    form.querySelectorAll("input, select, button").forEach(el => el.disabled = true);

    // Mostrar mensaje y la sección de pago
    mostrarMensajeReserva(
      "exito",
      "Reserva registrada. Ahora completa el pago para confirmar tu vuelo."
    );

    if (seccionPago) {
      seccionPago.style.display = "block";
      // rellenar resumen del pago
      const resumenPagoEl = document.getElementById("resumenPagoInline");
      if (resumenPagoEl) {
        resumenPagoEl.textContent =
          `Total a pagar: US$ ${nuevaReserva.total} • Pasajero: ${nuevaReserva.pasajero} • Vuelo ${nuevaReserva.vueloId}`;
      }
      seccionPago.scrollIntoView({ behavior: "smooth" });
    }
  });

  // ----- SUBMIT PAGO (PASO 2) -----
  const formPago = document.getElementById("formPago");
  if (formPago) {
    formPago.addEventListener("submit", (e) => {
      e.preventDefault();

      // Leer reserva desde memoria o localStorage
      if (!reservaPendientePago) {
        const dataPend = localStorage.getItem("reservaPendientePago");
        if (dataPend) {
          try {
            reservaPendientePago = JSON.parse(dataPend);
          } catch (e) {
            console.error("Error parseando reservaPendientePago:", e);
          }
        }
      }

      if (!reservaPendientePago) {
        mostrarMensajePago("error", "No se encontró una reserva pendiente de pago.");
        return;
      }

      const metodo = (document.querySelector('input[name="metodo"]:checked') || {}).value;
      const numTarjeta = document.getElementById("numTarjeta").value.trim();
      const nombreTitular = document.getElementById("nombreTitular").value.trim();
      const fechaVenc = document.getElementById("fechaVenc").value.trim();
      const cvv = document.getElementById("cvv").value.trim();

      if (metodo === "tarjeta") {
        if (!numTarjeta || numTarjeta.replace(/\s/g, "").length < 13) {
          mostrarMensajePago("error", "Ingresa un número de tarjeta válido.");
          return;
        }
        if (!nombreTitular) {
          mostrarMensajePago("error", "Ingresa el nombre del titular.");
          return;
        }
        if (!/^\d{2}\/\d{2}$/.test(fechaVenc)) {
          mostrarMensajePago("error", "La fecha de vencimiento debe tener el formato MM/AA.");
          return;
        }
        if (!/^\d{3,4}$/.test(cvv)) {
          mostrarMensajePago("error", "Ingresa un CVV válido (3 o 4 dígitos).");
          return;
        }
      } else if (metodo === "paypal") {
        // Para la simulación no pedimos más datos
      } else {
        mostrarMensajePago("error", "Selecciona un método de pago.");
        return;
      }

      // Simular proceso de cobro
      mostrarMensajePago(
        "exito",
        "Pago realizado con éxito. Se ha enviado un correo de confirmación con los detalles de tu vuelo."
      );

      // Actualizar reserva global a "Pagado"
      const reservas = obtenerReservas();
      const idx = reservas.findIndex(r => r.idReserva === reservaPendientePago.idReserva);
      if (idx !== -1) {
        reservas[idx].estadoPago = "Pagado";
        reservas[idx].metodoPago = (metodo === "tarjeta") ? "Tarjeta de crédito" : "PayPal";
        guardarReservas(reservas);
      }

      // Guardar como reservaActual para el panel del cliente
      const reservaFinal = {
        ...reservaPendientePago,
        estadoPago: "Pagado",
        metodoPago: (metodo === "tarjeta") ? "Tarjeta de crédito" : "PayPal"
      };
      localStorage.setItem("reservaActual", JSON.stringify(reservaFinal));

      // Limpiar pendiente
      localStorage.removeItem("reservaPendientePago");

      // Opcional: desactivar el formulario de pago
      formPago.querySelectorAll("input, button").forEach(el => el.disabled = true);

      setTimeout(() => {
        window.location.href = "panelcliente.html";
      }, 2500);
    });
  }
});
