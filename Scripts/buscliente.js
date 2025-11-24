// ====================== BASE DE DATOS SIMULADA ======================
const vuelos = window.vuelosNova || [];
// ========== PERFIL + SIDEBAR EN BUSCAR VUELOS ==========
document.addEventListener("DOMContentLoaded", function () {

    const data = localStorage.getItem("clienteActual");
    if (!data) {
        window.location.href = "InicioSesion.html";
        return;
    }

    const cliente = JSON.parse(data);

    // sidebar
    const nombreEl = document.getElementById("sidebarNombreCliente");
    const emailEl  = document.getElementById("sidebarEmailCliente");

    if (nombreEl) nombreEl.textContent = cliente.nombre;
    if (emailEl)  emailEl.textContent  = cliente.correo;

    const btnCerrar = document.getElementById("btnCerrarSesionLateral");
    if (btnCerrar) {
        btnCerrar.addEventListener("click", () => {
            localStorage.removeItem("clienteActual");
            window.location.href = "InicioSesion.html";
        });
    }
});

// ====================== UTILIDAD FECHA ======================
function formatearFechaInput(valor) {
    if (!valor) return "";
    const [y, m, d] = valor.split("-");
    return `${d}/${m}/${y}`;  // DD/MM/YYYY
}

// Convierte "DD/MM/YYYY" a Date
function parseFechaDDMMYYYY(fechaStr) {
    const [d, m, y] = fechaStr.split("/");
    return new Date(parseInt(y, 10), parseInt(m, 10) - 1, parseInt(d, 10));
}

// diferencia absoluta en días entre dos fechas Date
function diffDias(a, b) {
    const ms = Math.abs(a.getTime() - b.getTime());
    return Math.round(ms / (1000 * 60 * 60 * 24));
}

// ====================== LÓGICA DE BÚSQUEDA ======================
document.addEventListener("DOMContentLoaded", () => {
    const form    = document.getElementById("formBuscarVuelos");
    const lista   = document.getElementById("listaResultados");
    const mensaje = document.getElementById("mensajeResultados");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const origenRaw   = document.getElementById("origen").value.trim();
        const destinoRaw  = document.getElementById("destino").value.trim();
        const fechaRaw    = document.getElementById("fechaIda").value;

        const origen  = origenRaw.toLowerCase();
        const destino = destinoRaw.toLowerCase();
        const fecha   = formatearFechaInput(fechaRaw);

        // 👉 VALIDAR: fecha de ida obligatoria
        if (!fechaRaw) {
            mensaje.textContent = "Debes seleccionar una fecha de ida para buscar vuelos.";
            lista.innerHTML = "";
            return;
        }

        // 1) Filtrar por origen/destino
        const candidatos = vuelos.filter(v =>
            (!origen  || v.origen.toLowerCase().includes(origen)) &&
            (!destino || v.destino.toLowerCase().includes(destino))
        );

        if (candidatos.length === 0) {
            mensaje.textContent = "No se encontraron vuelos con esos criterios.";
            lista.innerHTML = "";
            return;
        }

        // 2) Filtrar exactos por fecha
        const exactos = candidatos.filter(v => v.fecha === fecha);

        if (exactos.length > 0) {
            mensaje.textContent = `Se encontraron ${exactos.length} vuelo(s) para la fecha seleccionada.`;
            pintarResultados(exactos, lista, false);
            return;
        }

        // 3) Alternativos dentro del MISMO mes/año
        const fechaBuscada = parseFechaDDMMYYYY(fecha);
        const [dBus, mBus, yBus] = fecha.split("/").map(n => parseInt(n, 10));

        let alternativos = candidatos.filter(v => {
            const [, m, y] = v.fecha.split("/").map(n => parseInt(n, 10));
            return m === mBus && y === yBus;
        });

        if (alternativos.length === 0) {
            mensaje.textContent = "No hay vuelos exactos ni cercanos en este mes.";
            lista.innerHTML = "";
            return;
        }

        // 4) Calcular diferencia en días
        alternativos = alternativos.map(v => {
            v.diff = diffDias(parseFechaDDMMYYYY(v.fecha), fechaBuscada);
            return v;
        });

        // 5) Ordenar por diferencia ascendente
        alternativos.sort((a, b) => a.diff - b.diff);

        mensaje.textContent = `No hay vuelos exactos, pero encontramos ${alternativos.length} vuelo(s) cercano(s):`;
        pintarResultados(alternativos, lista, true);
    });

});

// ====================== PINTAR RESULTADOS ======================
function pintarResultados(listaVuelos, contenedor, mostrarDiff) {
    contenedor.innerHTML = listaVuelos.map(v => `
        <div class="resultado-vuelo" style="border:1px solid #ddd; border-radius:10px; padding:15px; margin-bottom:10px;">
            <h3 style="margin-bottom:4px;">${v.origen} → ${v.destino}</h3>
            <p style="font-size:0.9rem; color:#555;">
                Fecha: ${v.fecha}
                ${
                    mostrarDiff && typeof v.diff === "number"
                        ? `<span style="font-size:0.8rem; color:#999;"> (± ${v.diff} día(s))</span>`
                        : ""
                }
            </p>
            <p style="font-size:0.9rem; color:#555;">Clase: ${v.clase}</p>
            <p style="font-size:0.9rem;">Precio: <strong>US$ ${v.precio}</strong></p>
            <p style="font-size:0.85rem; color:#777;">Código: <strong>${v.codigo}</strong></p>
            <button class="btn-crear seleccionarVuelo"
                    style="width:100%; margin-top:8px; font-size:0.9rem;"
                    data-id="${v.id}">
                Seleccionar vuelo
            </button>
        </div>
    `).join("");

    document.querySelectorAll(".seleccionarVuelo").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.dataset.id, 10);
            seleccionarVuelo(id);
        });
    });
}

// ====================== GUARDAR EN LOCALSTORAGE ======================
function seleccionarVuelo(id) {
    const vuelo = vuelos.find(v => v.id === id);
    if (!vuelo) return;

    const vueloParaReserva = {
        idVuelo:   vuelo.codigo,
        origen:    vuelo.origen,
        destino:   vuelo.destino,
        fechaIda:  vuelo.fecha,
        fechaVuelta: null,
        horaSalida: "07:30 AM",
        precio:    vuelo.precio
    };

    localStorage.setItem("vueloSeleccionado", JSON.stringify(vueloParaReserva));
    window.location.href = "reservarvuelo.html";
}
