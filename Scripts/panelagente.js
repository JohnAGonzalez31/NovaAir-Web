// ====== CONSTANTES Y UTILIDADES ======
const TOTAL_ASIENTOS_POR_VUELO = 36;

// Reservas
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

// Cuenta cuántos asientos ocupados hay para un vuelo (según reservas activas)
function contarAsientosOcupados(codigoVuelo) {
  const reservas = obtenerReservas();
  return reservas.filter(r =>
    r.vueloId === codigoVuelo &&
    r.estadoReserva !== "Cancelada"
  ).length;
}

// ====== ESTADO LOCAL DE VUELOS ======
// Copiamos la BD simulada en un array local
let vuelos = (window.vuelosNova || []).map(v => ({
  ...v,
  estado: v.estado || "Activo"
}));

let vuelosFiltrados = null;

let indiceEditando = null;

// ====== INICIALIZACIÓN ======
document.addEventListener("DOMContentLoaded", () => {
  // --- Validar agente logueado ---
  const dataAgente = localStorage.getItem("agenteActual");
  if (!dataAgente) {
    window.location.href = "iniciosesion.html";
    return;
  }

  const agente = JSON.parse(dataAgente);
  const nombreEl = document.getElementById("nombreAgente");
  const emailEl  = document.getElementById("emailAgente");

  if (nombreEl) nombreEl.textContent = agente.nombre || "Agente Nova";
  if (emailEl)  emailEl.textContent  = agente.correo || "agente@novahorizonair.com";

  // Botón cerrar sesión
  const btnCerrar = document.getElementById("btnCerrarSesion");
  if (btnCerrar) {
    btnCerrar.addEventListener("click", () => {
      localStorage.removeItem("agenteActual");
      window.location.href = "iniciosesion.html";
    });
  }

  // Botón nuevo vuelo
  const btnNuevoVuelo = document.getElementById("btnNuevoVuelo");
  if (btnNuevoVuelo) {
    btnNuevoVuelo.addEventListener("click", () => abrirModalNuevo());
  }

  // Buscador por código de vuelo
  const inputBuscar = document.getElementById("inputBuscarCodigo");
  if (inputBuscar) {
    inputBuscar.addEventListener("input", () => {
      const termino = inputBuscar.value.trim().toLowerCase();

      if (!termino) {
        // sin texto → se muestran todos
        vuelosFiltrados = null;
      } else {
        vuelosFiltrados = vuelos.filter(v =>
          (v.codigo || "").toLowerCase().includes(termino)
        );
      }

      pintarTablaVuelos();
    });
  }

  // Modal
  prepararModal();

  // Pintar dashboard
  refrescarDashboard();
  pintarTablaVuelos();
});

// ====== DASHBOARD RESUMEN ======
function refrescarDashboard() {
  const total = vuelos.length;
  const cancelados = vuelos.filter(v => v.estado === "Cancelado").length;
  const activos = total - cancelados;

  const elTotal = document.getElementById("cardTotalVuelos");
  const elAct   = document.getElementById("cardVuelosActivos");
  const elCanc  = document.getElementById("cardVuelosCancelados");

  if (elTotal) elTotal.textContent = total;
  if (elAct)   elAct.textContent   = activos;
  if (elCanc)  elCanc.textContent  = cancelados;
}
function pintarTablaVuelos() {
  const tbody = document.getElementById("tbodyVuelos");
  const msg   = document.getElementById("mensajeSinVuelos");
  if (!tbody) return;

  const lista = vuelosFiltrados || vuelos;

  if (lista.length === 0) {
    tbody.innerHTML = "";
    if (msg) {
      msg.textContent = vuelos.length === 0
        ? "No hay vuelos registrados actualmente."
        : "No se encontraron vuelos que coincidan con el código buscado.";
      msg.style.display = "block";
    }
    return;
  }

  if (msg) msg.style.display = "none";

  tbody.innerHTML = lista.map((v, idx) => {
    const ocupados = contarAsientosOcupados(v.codigo);
    const disponibles = Math.max(TOTAL_ASIENTOS_POR_VUELO - ocupados, 0);
    const estado = v.estado || "Activo";
    const claseEstado = estado === "Cancelado" ? "cancelado" : "activo";

    // OJO: usamos data-codigo para poder recuperar el índice real luego
    return `
      <tr data-codigo="${v.codigo}">
        <td>${v.codigo}</td>
        <td>${v.origen}</td>
        <td>${v.destino}</td>
        <td>${v.fecha}</td>
        <td>${v.clase}</td>
        <td>US$ ${v.precio}</td>
        <td><span class="text-asientos">${disponibles}/${TOTAL_ASIENTOS_POR_VUELO}</span></td>
        <td>
          <span class="badge-estado ${claseEstado}">
            ${estado}
          </span>
        </td>
        <td>
          <div class="acciones-wrapper">
            <button type="button" class="btn-menu">⋮</button>
            <div class="menu-opciones">
              <button type="button" class="opcion-editar">Editar</button>
              <button type="button" class="opcion-cancelar">Cancelar vuelo</button>
            </div>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  // Añadir eventos a los menús
  prepararMenusAcciones();
}

function prepararMenusAcciones() {
  // Cerrar menús al hacer click fuera
  document.addEventListener("click", cerrarMenusExterno, { once: true });

  document.querySelectorAll(".acciones-wrapper").forEach(wrapper => {
    const btn = wrapper.querySelector(".btn-menu");
    const menu = wrapper.querySelector(".menu-opciones");
    if (!btn || !menu) return;

    btn.onclick = (e) => {
      e.stopPropagation();
      // cerrar otros
      document.querySelectorAll(".menu-opciones.open")
        .forEach(m => m.classList.remove("open"));
      menu.classList.toggle("open");
    };

    const tr = wrapper.closest("tr");
    const codigoVuelo = tr.dataset.codigo;
    const indexReal = vuelos.findIndex(v => v.codigo === codigoVuelo);

    const btnEditar = menu.querySelector(".opcion-editar");
    const btnCancelar = menu.querySelector(".opcion-cancelar");

    btnEditar.onclick = () => {
      menu.classList.remove("open");
      abrirModalEditar(indexReal);
    };

    btnCancelar.onclick = () => {
      menu.classList.remove("open");
      cancelarVuelo(indexReal);
    };
  });
}


function cerrarMenusExterno() {
  document.querySelectorAll(".menu-opciones.open")
    .forEach(m => m.classList.remove("open"));
}

// ====== CANCELAR VUELO ======
function cancelarVuelo(index) {
  const vuelo = vuelos[index];
  if (!vuelo) return;

  if (vuelo.estado === "Cancelado") {
    alert("Este vuelo ya está cancelado.");
    return;
  }

  const confirmar = window.confirm(
    `¿Seguro que deseas cancelar el vuelo ${vuelo.codigo} (${vuelo.origen} → ${vuelo.destino})?\n\n` +
    "Se cancelarán también las reservas asociadas."
  );
  if (!confirmar) return;

  // Cambiar estado del vuelo
  vuelo.estado = "Cancelado";

  // Cancelar reservas asociadas
  const reservas = obtenerReservas();
  let modificadas = 0;
  reservas.forEach(r => {
    if (r.vueloId === vuelo.codigo && r.estadoReserva !== "Cancelada") {
      r.estadoReserva = "Cancelada";
      modificadas++;
    }
  });
  if (modificadas > 0) {
    guardarReservas(reservas);
  }

  alert("Vuelo cancelado correctamente. Se han actualizado las reservas asociadas.");

  refrescarDashboard();
  pintarTablaVuelos();
}

// ====== MODAL NUEVO / EDITAR VUELO ======
function prepararModal() {
  const overlay = document.getElementById("modalVuelo");
  const btnCancelar = document.getElementById("btnCancelarModal");
  const form = document.getElementById("formVuelo");

  if (!overlay || !form) return;

  if (btnCancelar) {
    btnCancelar.addEventListener("click", () => {
      overlay.classList.remove("show");
    });
  }

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.classList.remove("show");
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const codigo = document.getElementById("inputCodigo").value.trim();
    const origen = document.getElementById("inputOrigen").value.trim();
    const destino = document.getElementById("inputDestino").value.trim();
    const fecha = document.getElementById("inputFecha").value;
    const clase = document.getElementById("inputClase").value;
    const precio = parseFloat(document.getElementById("inputPrecio").value) || 0;

    if (!codigo || !origen || !destino || !fecha) {
      alert("Completa todos los campos requeridos.");
      return;
    }

    const vueloData = {
      codigo,
      origen,
      destino,
      fecha,
      clase,
      precio,
      estado: "Activo"
    };

    if (indiceEditando === null) {
      // Nuevo vuelo
      vuelos.push(vueloData);
    } else {
      // Editar
      vuelos[indiceEditando] = {
        ...vuelos[indiceEditando],
        ...vueloData
      };
    }

    overlay.classList.remove("show");
    indiceEditando = null;

    refrescarDashboard();
    pintarTablaVuelos();
  });
}

function abrirModalNuevo() {
  indiceEditando = null;
  const overlay = document.getElementById("modalVuelo");
  const titulo = document.getElementById("modalTitulo");

  if (titulo) titulo.textContent = "Nuevo vuelo";

  document.getElementById("formVuelo").reset();

  overlay.classList.add("show");
}

function abrirModalEditar(index) {
  indiceEditando = index;
  const vuelo = vuelos[index];
  if (!vuelo) return;

  const overlay = document.getElementById("modalVuelo");
  const titulo = document.getElementById("modalTitulo");

  if (titulo) titulo.textContent = `Editar vuelo ${vuelo.codigo}`;

  document.getElementById("inputCodigo").value  = vuelo.codigo;
  document.getElementById("inputOrigen").value  = vuelo.origen;
  document.getElementById("inputDestino").value = vuelo.destino;
  document.getElementById("inputFecha").value   = formatearFechaInput(vuelo.fecha); // DD/MM/YYYY → YYYY-MM-DD
  document.getElementById("inputClase").value   = vuelo.clase || "Economica";
  document.getElementById("inputPrecio").value  = vuelo.precio;

  overlay.classList.add("show");
}

// Convierte "DD/MM/YYYY" a "YYYY-MM-DD" para el input date
function formatearFechaInput(fechaDDMMYYYY) {
  if (!fechaDDMMYYYY) return "";
  const partes = fechaDDMMYYYY.split("/");
  if (partes.length !== 3) return "";
  const [d, m, y] = partes;
  return `${y}-${m.padStart(2,"0")}-${d.padStart(2,"0")}`;
}
